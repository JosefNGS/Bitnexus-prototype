## BitNexus Command Center – Technical Stack Specification

### Part 2: Concurrency & Real-time Architecture (Elixir Reference → Go Implementation)

**Version**: 1.1  
**Date**: December 2025  

> **Note**  
> This document shows Elixir/OTP and Phoenix patterns as a **reference design** for supervision, workers, and real-time channels.  
> In the Go stack, these concepts map to:
> - Goroutine-based workers with supervisor-like managers  
> - Redis-backed job queues and worker pools  
> - WebSocket hubs (e.g. Gorilla WebSocket) for dashboard, leaderboard, messaging, and notifications.  
> The high-level architecture and message flows remain identical; only the implementation language/tooling changes.

---

### OTP Design Patterns

#### 1. GenServer for Stateful Bot Management

Each active bot runs as a dedicated GenServer process, maintaining state and handling periodic updates.

```elixir
defmodule BitNexus.Bots.BotServer do
  use GenServer
  require Logger

  @update_interval :timer.minutes(5)

  # Client API
  def start_link(bot_id) do
    GenServer.start_link(__MODULE__, bot_id, name: via_tuple(bot_id))
  end

  def get_performance(bot_id) do
    GenServer.call(via_tuple(bot_id), :get_performance)
  end

  def update_config(bot_id, config) do
    GenServer.cast(via_tuple(bot_id), {:update_config, config})
  end

  def stop(bot_id) do
    GenServer.stop(via_tuple(bot_id))
  end

  # Server Callbacks
  @impl true
  def init(bot_id) do
    case BitNexus.Bots.get_bot(bot_id) do
      {:ok, bot} ->
        schedule_performance_update()
        Phoenix.PubSub.subscribe(BitNexus.PubSub, "bot:#{bot_id}")

        initial_state = %{
          bot: bot,
          metrics: %{roi: 0.0, uptime: 0, last_active: DateTime.utc_now()},
          config: bot.config
        }

        Logger.info("Bot #{bot_id} started")
        {:ok, initial_state}

      {:error, reason} ->
        {:stop, reason}
    end
  end

  @impl true
  def handle_call(:get_performance, _from, state) do
    {:reply, state.metrics, state}
  end

  @impl true
  def handle_cast({:update_config, new_config}, state) do
    updated_bot = %{state.bot | config: new_config}
    BitNexus.Bots.update_bot(updated_bot)
    {:noreply, %{state | bot: updated_bot, config: new_config}}
  end

  @impl true
  def handle_info(:update_performance, state) do
    new_metrics = calculate_metrics(state.bot)

    Phoenix.PubSub.broadcast(
      BitNexus.PubSub,
      "user:#{state.bot.user_id}",
      {:bot_update, %{bot_id: state.bot.id, metrics: new_metrics}}
    )

    schedule_performance_update()
    {:noreply, %{state | metrics: new_metrics}}
  end

  @impl true
  def handle_info({:sale_completed, sale}, state) do
    Logger.info("Bot #{state.bot.id} generated sale: #{sale.amount}")
    updated_metrics = update_metrics_with_sale(state.metrics, sale)
    {:noreply, %{state | metrics: updated_metrics}}
  end

  # Private functions
  defp via_tuple(bot_id) do
    {:via, Registry, {BitNexus.BotRegistry, bot_id}}
  end

  defp schedule_performance_update do
    Process.send_after(self(), :update_performance, @update_interval)
  end

  defp calculate_metrics(bot) do
    sales = BitNexus.Marketplace.get_bot_sales(bot.id, days: 1)

    total_revenue =
      Enum.reduce(sales, 0, fn sale, acc ->
        acc + sale.commission_amount
      end)

    roi = if bot.cost > 0, do: (total_revenue / bot.cost) * 100, else: 0.0

    %{
      roi: Float.round(roi, 2),
      daily_revenue: total_revenue,
      sales_count: length(sales),
      uptime: calculate_uptime(bot),
      last_active: DateTime.utc_now()
    }
  end

  defp update_metrics_with_sale(metrics, sale) do
    %{
      metrics
      | daily_revenue: metrics.daily_revenue + sale.commission_amount,
        sales_count: metrics.sales_count + 1,
        last_active: DateTime.utc_now()
    }
  end

  defp calculate_uptime(bot) do
    _now = DateTime.utc_now()
    _diff = DateTime.diff(_now, bot.deployed_at, :second)
    99.9  # Simplified - would track actual downtime in production
  end
end
```

---

#### 2. Dynamic Supervisor for Bot Scaling

```elixir
defmodule BitNexus.Bots.BotSupervisor do
  use DynamicSupervisor

  def start_link(init_arg) do
    DynamicSupervisor.start_link(__MODULE__, init_arg, name: __MODULE__)
  end

  @impl true
  def init(_init_arg) do
    DynamicSupervisor.init(strategy: :one_for_one)
  end

  def start_bot(bot_id) do
    spec = {BitNexus.Bots.BotServer, bot_id}
    DynamicSupervisor.start_child(__MODULE__, spec)
  end

  def stop_bot(bot_id) do
    case Registry.lookup(BitNexus.BotRegistry, bot_id) do
      [{pid, _}] -> DynamicSupervisor.terminate_child(__MODULE__, pid)
      [] -> {:error, :not_found}
    end
  end

  def list_active_bots do
    __MODULE__
    |> DynamicSupervisor.which_children()
    |> Enum.map(fn {_, pid, _, _} -> pid end)
  end
end
```

---

#### 3. Application Supervision Tree

```elixir
defmodule BitNexus.Application do
  use Application

  @impl true
  def start(_type, _args) do
    children = [
      BitNexus.Repo,
      BitNexusWeb.Telemetry,
      {Phoenix.PubSub, name: BitNexus.PubSub},
      {Finch, name: BitNexus.Finch},
      BitNexusWeb.Presence,
      {Oban, Application.fetch_env!(:bitnexus, Oban)},
      {Registry, keys: :unique, name: BitNexus.BotRegistry},
      BitNexus.Bots.BotSupervisor,
      BitNexus.Analytics.MetricsCollector,
      BitNexus.Payments.CommissionCalculator,
      BitNexusWeb.Endpoint
    ]

    opts = [strategy: :one_for_one, name: BitNexus.Supervisor]
    Supervisor.start_link(children, opts)
  end

  @impl true
  def config_change(changed, _new, removed) do
    BitNexusWeb.Endpoint.config_change(changed, removed)
    :ok
  end
end
```

---

### Phoenix Channels – Real-time Architecture

#### 1. User Socket Configuration

```elixir
defmodule BitNexusWeb.UserSocket do
  use Phoenix.Socket

  channel "dashboard:*", BitNexusWeb.DashboardChannel
  channel "leaderboard:*", BitNexusWeb.LeaderboardChannel
  channel "messaging:*", BitNexusWeb.MessagingChannel
  channel "notifications:*", BitNexusWeb.NotificationsChannel

  @impl true
  def connect(%{"token" => token}, socket, _connect_info) do
    case BitNexus.Auth.Guardian.decode_and_verify(token) do
      {:ok, claims} ->
        user_id = claims["sub"]
        socket = assign(socket, :user_id, user_id)
        {:ok, socket}

      {:error, _reason} ->
        :error
    end
  end

  def connect(_params, _socket, _connect_info), do: :error

  @impl true
  def id(socket), do: "user_socket:#{socket.assigns.user_id}"
end
```

---

#### 2. Dashboard Channel – Personal Metrics

```elixir
defmodule BitNexusWeb.DashboardChannel do
  use Phoenix.Channel
  require Logger

  @impl true
  def join("dashboard:" <> user_id, _params, socket) do
    if authorized?(socket, user_id) do
      send(self(), :after_join)
      {:ok, socket}
    else
      {:error, %{reason: "unauthorized"}}
    end
  end

  @impl true
  def handle_info(:after_join, socket) do
    user_id = socket.assigns.user_id

    push(socket, "initial_data", get_dashboard_data(user_id))

    Phoenix.PubSub.subscribe(BitNexus.PubSub, "user:#{user_id}")
    Phoenix.PubSub.subscribe(BitNexus.PubSub, "user:#{user_id}:bots")
    Phoenix.PubSub.subscribe(BitNexus.PubSub, "user:#{user_id}:commissions")

    Logger.info("User #{user_id} connected to dashboard")
    {:noreply, socket}
  end

  @impl true
  def handle_info({:bot_update, data}, socket) do
    push(socket, "bot_performance", data)
    {:noreply, socket}
  end

  @impl true
  def handle_info({:new_commission, commission}, socket) do
    push(socket, "commission_received", %{
      amount: commission.amount,
      source: commission.source,
      timestamp: commission.inserted_at
    })

    push(socket, "celebration", %{type: "commission"})
    {:noreply, socket}
  end

  @impl true
  def handle_info({:balance_update, new_balance}, socket) do
    push(socket, "balance_changed", %{nxc_balance: new_balance})
    {:noreply, socket}
  end

  @impl true
  def handle_in("refresh", _params, socket) do
    user_id = socket.assigns.user_id
    data = get_dashboard_data(user_id)
    {:reply, {:ok, data}, socket}
  end

  defp authorized?(socket, user_id) do
    socket.assigns.user_id == user_id
  end

  defp get_dashboard_data(user_id) do
    user = BitNexus.Users.get_user!(user_id)
    bots = BitNexus.Bots.list_user_bots(user_id)

    %{
      nxc_balance: user.nxc_balance,
      daily_roi: calculate_daily_roi(bots),
      active_bots: length(bots),
      total_commissions_today: get_daily_commissions(user_id),
      rank: user.rank,
      tier: user.tier
    }
  end

  defp calculate_daily_roi(bots) do
    bots
    |> Enum.reduce(0.0, fn bot, acc ->
      acc + BitNexus.Bots.BotServer.get_performance(bot.id).roi
    end)
    |> Float.round(2)
  end

  defp get_daily_commissions(user_id) do
    today = Date.utc_today()

    BitNexus.Payments.get_commissions(user_id, date: today)
    |> Enum.reduce(0, fn comm, acc -> acc + comm.amount end)
  end
end
```

---

#### 3. Leaderboard Channel – Global Rankings

```elixir
defmodule BitNexusWeb.LeaderboardChannel do
  use Phoenix.Channel

  @impl true
  def join("leaderboard:global", _params, socket) do
    send(self(), :after_join)
    {:ok, socket}
  end

  @impl true
  def handle_info(:after_join, socket) do
    Phoenix.PubSub.subscribe(BitNexus.PubSub, "leaderboard:updates")

    leaderboard = BitNexus.Analytics.get_leaderboard("weekly")
    push(socket, "leaderboard_data", %{rankings: leaderboard})

    {:noreply, socket}
  end

  @impl true
  def handle_info({:leaderboard_update, new_rankings}, socket) do
    push(socket, "rankings_changed", %{rankings: new_rankings})
    {:noreply, socket}
  end

  @impl true
  def handle_in("get_timeframe", %{"timeframe" => timeframe}, socket) do
    leaderboard = BitNexus.Analytics.get_leaderboard(timeframe)
    {:reply, {:ok, %{rankings: leaderboard}}, socket}
  end
end
```

---

#### 4. Messaging Channel – E2E Encrypted Chat

```elixir
defmodule BitNexusWeb.MessagingChannel do
  use Phoenix.Channel

  @impl true
  def join("messaging:" <> conversation_id, _params, socket) do
    if can_access_conversation?(socket.assigns.user_id, conversation_id) do
      send(self(), {:after_join, conversation_id})
      {:ok, assign(socket, :conversation_id, conversation_id)}
    else
      {:error, %{reason: "unauthorized"}}
    end
  end

  @impl true
  def handle_info({:after_join, conversation_id}, socket) do
    messages = BitNexus.Messaging.get_recent_messages(conversation_id, limit: 50)
    push(socket, "message_history", %{messages: messages})

    Phoenix.PubSub.subscribe(BitNexus.PubSub, "conversation:#{conversation_id}")

    {:ok, _} =
      BitNexusWeb.Presence.track(socket, socket.assigns.user_id, %{
        online_at: System.system_time(:second)
      })

    {:noreply, socket}
  end

  @impl true
  def handle_in("send_message", %{"content" => encrypted_content}, socket) do
    user_id = socket.assigns.user_id
    conversation_id = socket.assigns.conversation_id

    {:ok, message} =
      BitNexus.Messaging.create_message(%{
        conversation_id: conversation_id,
        sender_id: user_id,
        encrypted_content: encrypted_content,
        timestamp: DateTime.utc_now()
      })

    broadcast!(socket, "new_message", %{
      id: message.id,
      sender_id: user_id,
      encrypted_content: encrypted_content,
      timestamp: message.timestamp
    })

    {:reply, {:ok, %{message_id: message.id}}, socket}
  end

  @impl true
  def handle_info({:new_message, message}, socket) do
    push(socket, "new_message", message)
    {:noreply, socket}
  end

  defp can_access_conversation?(user_id, conversation_id) do
    BitNexus.Messaging.user_in_conversation?(user_id, conversation_id)
  end
end
```

---

#### 5. Phoenix Presence – Online Status

```elixir
defmodule BitNexusWeb.Presence do
  use Phoenix.Presence,
    otp_app: :bitnexus,
    pubsub_server: BitNexus.PubSub
end
```

---

### Authentication & Authorization

#### 1. Guardian Configuration

```elixir
defmodule BitNexus.Auth.Guardian do
  use Guardian, otp_app: :bitnexus

  alias BitNexus.Users

  def subject_for_token(%{id: id}, _claims) do
    {:ok, to_string(id)}
  end

  def subject_for_token(_, _), do: {:error, :invalid_resource}

  def resource_from_claims(%{"sub" => id}) do
    case Users.get_user(id) do
      nil -> {:error, :resource_not_found}
      user -> {:ok, user}
    end
  end

  def resource_from_claims(_claims), do: {:error, :invalid_claims}

  def create_token(user, claims \\ %{}) do
    additional_claims = %{
      "tier" => user.tier,
      "rank" => user.rank,
      "permissions" => get_user_permissions(user)
    }

    encode_and_sign(user, Map.merge(claims, additional_claims), ttl: {1, :day})
  end

  def get_user_permissions(user) do
    base_permissions = ["read:own_data", "write:own_data"]

    tier_permissions =
      case user.tier do
        tier when tier >= 5 -> ["manage:alliance", "access:premium_features"]
        tier when tier >= 3 -> ["access:premium_features"]
        _ -> []
      end

    base_permissions ++ tier_permissions
  end
end
```

---

#### 2. Authentication Pipeline

```elixir
defmodule BitNexusWeb.AuthPipeline do
  use Guardian.Plug.Pipeline,
    otp_app: :bitnexus,
    module: BitNexus.Auth.Guardian,
    error_handler: BitNexusWeb.AuthErrorHandler

  plug Guardian.Plug.VerifyHeader, scheme: "Bearer"
  plug Guardian.Plug.EnsureAuthenticated
  plug Guardian.Plug.LoadResource
end

defmodule BitNexusWeb.AuthErrorHandler do
  import Plug.Conn

  @behaviour Guardian.Plug.ErrorHandler

  @impl Guardian.Plug.ErrorHandler
  def auth_error(conn, {type, _reason}, _opts) do
    body = Jason.encode!(%{error: to_string(type)})

    conn
    |> put_resp_content_type("application/json")
    |> send_resp(401, body)
  end
end
```

---

#### 3. Role-Based Access Control

```elixir
defmodule BitNexusWeb.Plugs.RequirePermission do
  import Plug.Conn
  import Phoenix.Controller

  def init(permission), do: permission

  def call(conn, required_permission) do
    user = Guardian.Plug.current_resource(conn)

    if has_permission?(user, required_permission) do
      conn
    else
      conn
      |> put_status(:forbidden)
      |> json(%{error: "Insufficient permissions"})
      |> halt()
    end
  end

  defp has_permission?(user, permission) do
    permissions = BitNexus.Auth.Guardian.get_user_permissions(user)
    permission in permissions
  end
end
```

---

### Background Job Processing with Oban

#### 1. Oban Configuration

```elixir
# config/config.exs
config :bitnexus, Oban,
  repo: BitNexus.Repo,
  plugins: [
    {Oban.Plugins.Pruner, max_age: 60 * 60 * 24 * 7},
    {Oban.Plugins.Cron,
     crontab: [
       {"0 0 * * *", BitNexus.Workers.DailyReportGenerator},
       {"*/15 * * * *", BitNexus.Workers.LeaderboardUpdater},
       {"0 */6 * * *", BitNexus.Workers.AnalyticsCruncher},
       {"*/5 * * * *", BitNexus.Workers.BotHealthCheck}
     ]}
  ],
  queues: [
    default: 10,
    commissions: 20,
    n8n_triggers: 15,
    ai_generation: 5,
    emails: 10,
    analytics: 5
  ]
```

---

#### 2. Commission Processing Worker

```elixir
defmodule BitNexus.Workers.CommissionProcessor do
  use Oban.Worker,
    queue: :commissions,
    max_attempts: 3,
    priority: 1

  alias BitNexus.{Payments, Alliance, N8N}

  @impl Oban.Worker
  def perform(%Oban.Job{args: %{"sale_id" => sale_id}}) do
    with {:ok, sale} <- Payments.get_sale(sale_id),
         {:ok, tree} <- Alliance.get_upline_tree(sale.buyer_id),
         {:ok, commissions} <- calculate_commissions(sale, tree),
         {:ok, _} <- distribute_commissions(commissions) do
      N8N.trigger_workflow("commission_distributed", %{
        sale_id: sale_id,
        total_distributed: Enum.reduce(commissions, 0, fn comm, acc -> comm.amount + acc end)
      })

      :ok
    else
      {:error, reason} -> {:error, reason}
    end
  end

  defp calculate_commissions(sale, tree) do
    commission_plan = %{
      1 => 0.40,
      2 => 0.20,
      3 => 0.10,
      4 => 0.05,
      5 => 0.05,
      6 => 0.05,
      7 => 0.05,
      8 => 0.05,
      9 => 0.05,
      10 => 0.05
    }

    commissions =
      Enum.map(tree, fn {level, user_id} ->
        percentage = Map.get(commission_plan, level, 0)
        amount = sale.amount * percentage

        %{
          user_id: user_id,
          sale_id: sale.id,
          level: level,
          amount: amount,
          percentage: percentage
        }
      end)

    {:ok, commissions}
  end

  defp distribute_commissions(commissions) do
    Enum.each(commissions, fn comm ->
      Payments.add_commission(comm)

      Phoenix.PubSub.broadcast(
        BitNexus.PubSub,
        "user:#{comm.user_id}",
        {:new_commission, comm}
      )
    end)

    {:ok, :distributed}
  end
end
```

---

#### 3. AI Generation Worker

```elixir
defmodule BitNexus.Workers.AIContentGenerator do
  use Oban.Worker,
    queue: :ai_generation,
    max_attempts: 2

  @impl Oban.Worker
  def perform(%Oban.Job{args: args}) do
    %{
      "user_id" => user_id,
      "product_id" => product_id,
      "content_type" => content_type,
      "parameters" => params
    } = args

    BitNexus.N8N.Client.trigger_workflow("ai_generation", %{
      user_id: user_id,
      product_id: product_id,
      content_type: content_type,
      parameters: params,
      callback_url: "#{get_base_url()}/webhooks/ai_complete"
    })
  end

  defp get_base_url do
    Application.get_env(:bitnexus, BitNexusWeb.Endpoint)[:url][:host]
  end
end
```

---

### Next Part

The next document (Part 3) covers n8n automation workflows in detail:

- n8n workflow specifications  
- AI content generation pipelines  
- Marketing automation workflows  
- Commission processing flows


