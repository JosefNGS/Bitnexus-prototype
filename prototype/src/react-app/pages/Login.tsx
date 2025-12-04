// Login Page - OAuth, Email/Password, Tenant Selection

import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, User, Loader2, Github, Google } from "lucide-react";
import { useAuth } from "@/react-app/services/auth";
import { useTenant } from "@/react-app/contexts/TenantContext";
import { ROUTES } from "@/react-app/constants";
import { LoadingSpinner } from "@/react-app/components/LoadingSpinner";
import { initiateOAuthLogin } from "@/react-app/services/oauth";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, isPending, user } = useAuth();
  const { availableTenants, currentTenant, isLoading: tenantLoading } = useTenant();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedTenantId, setSelectedTenantId] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [loginMethod, setLoginMethod] = useState<"email" | "oauth">("email");

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      navigate(ROUTES.DASHBOARD, { replace: true });
    }
  }, [user, navigate]);

  // Set default tenant if available
  useEffect(() => {
    if (availableTenants.length > 0 && !selectedTenantId) {
      setSelectedTenantId(currentTenant?.id || availableTenants[0].id);
    }
  }, [availableTenants, currentTenant, selectedTenantId]);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError("Please enter both email and password");
      return;
    }

    if (!selectedTenantId && availableTenants.length > 0) {
      setError("Please select a tenant");
      return;
    }

    try {
      await login(email, password, selectedTenantId || undefined);
      navigate(ROUTES.DASHBOARD, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed. Please try again.");
    }
  };

  const handleOAuthLogin = (provider: "google" | "github") => {
    if (!selectedTenantId && availableTenants.length > 0) {
      setError("Please select a tenant");
      return;
    }
    
    try {
      initiateOAuthLogin(provider, selectedTenantId || undefined, ROUTES.DASHBOARD);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to initiate OAuth login");
    }
  };

  if (isPending || tenantLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-bg-deep">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-deep flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            BitNexus
          </h1>
          <p className="text-gray-400">Welcome back to your command center</p>
        </div>

        {/* Login Card */}
        <div className="bg-bg-card rounded-2xl p-8 border border-purple-500/20 shadow-xl">
          {/* Method Toggle */}
          <div className="flex gap-2 mb-6 bg-gray-800/50 rounded-xl p-1">
            <button
              onClick={() => setLoginMethod("email")}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
                loginMethod === "email"
                  ? "bg-purple-500 text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Email
            </button>
            <button
              onClick={() => setLoginMethod("oauth")}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
                loginMethod === "oauth"
                  ? "bg-purple-500 text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              OAuth
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-500/20 border border-red-500/30 rounded-xl text-red-400 text-sm">
              {error}
            </div>
          )}

          {/* Email/Password Login */}
          {loginMethod === "email" && (
            <form onSubmit={handleEmailLogin} className="space-y-4">
              {/* Tenant Selection */}
              {availableTenants.length > 0 && (
                <div>
                  <label className="block text-gray-400 text-sm mb-2">Tenant</label>
                  <select
                    value={selectedTenantId}
                    onChange={(e) => setSelectedTenantId(e.target.value)}
                    className="w-full bg-gray-800/50 border border-cyan-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                    required
                  >
                    {availableTenants.map((tenant) => (
                      <option key={tenant.id} value={tenant.id}>
                        {tenant.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Email */}
              <div>
                <label className="block text-gray-400 text-sm mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full bg-gray-800/50 border border-cyan-500/30 rounded-xl pl-11 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-gray-400 text-sm mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-gray-800/50 border border-cyan-500/30 rounded-xl pl-11 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                    required
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isPending}
                className="w-full bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isPending ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Logging in...</span>
                  </>
                ) : (
                  <>
                    <User className="w-5 h-5" />
                    <span>Login</span>
                  </>
                )}
              </button>
            </form>
          )}

          {/* OAuth Login */}
          {loginMethod === "oauth" && (
            <div className="space-y-4">
              {/* Tenant Selection */}
              {availableTenants.length > 0 && (
                <div>
                  <label className="block text-gray-400 text-sm mb-2">Tenant</label>
                  <select
                    value={selectedTenantId}
                    onChange={(e) => setSelectedTenantId(e.target.value)}
                    className="w-full bg-gray-800/50 border border-cyan-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                    required
                  >
                    {availableTenants.map((tenant) => (
                      <option key={tenant.id} value={tenant.id}>
                        {tenant.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* OAuth Buttons */}
              <button
                onClick={() => handleOAuthLogin("google")}
                className="w-full bg-white hover:bg-gray-100 text-gray-900 font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <Google className="w-5 h-5" />
                <span>Continue with Google</span>
              </button>

              <button
                onClick={() => handleOAuthLogin("github")}
                className="w-full bg-gray-800 hover:bg-gray-700 text-white font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2 border border-gray-700"
              >
                <Github className="w-5 h-5" />
                <span>Continue with GitHub</span>
              </button>
            </div>
          )}

          {/* Links */}
          <div className="mt-6 space-y-2 text-center">
            <p className="text-gray-400 text-sm">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-cyan-400 hover:text-cyan-300 font-medium"
              >
                Sign up
              </Link>
            </p>
            <p className="text-gray-400 text-sm">
              <Link
                to={ROUTES.PASSWORD_RESET}
                className="text-cyan-400 hover:text-cyan-300 font-medium"
              >
                Forgot password?
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
