import { useParams, Link } from "react-router";

import { ArrowLeft, Trophy, TrendingUp, Users, Wallet, Award, Calendar } from "lucide-react";



export default function UserProfilePage() {

  const { userId } = useParams<{ userId: string }>();



  // Mock user data based on userId

  const userProfiles: Record<string, any> = {

    "user-crypto-king": {

      username: "CryptoKing",

      rank: 1,

      tier: "Tier 5",

      joinDate: "Jan 2024",

      earnings: "$1,008.69",

      growth: "+12.3%",

      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=cryptoking",

      totalSales: 847,

      teamSize: 142,

      nxcBalance: 5420.50,

      achievements: ["Top Earner", "Network Builder", "Content Creator Pro"]

    },

    "user-nexus-master": {

      username: "NexusMaster",

      rank: 2,

      tier: "Tier 4",

      joinDate: "Feb 2024",

      earnings: "$238.87",

      growth: "+8.7%",

      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=nexusmaster",

      totalSales: 523,

      teamSize: 89,

      nxcBalance: 3210.25,

      achievements: ["Rising Star", "Alliance Leader"]

    },

    "user-alpha-trader": {

      username: "AlphaTrader",

      rank: 3,

      tier: "Tier 4",

      joinDate: "Mar 2024",

      earnings: "$100.09",

      growth: "+5.2%",

      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=alphatrader",

      totalSales: 312,

      teamSize: 67,

      nxcBalance: 1890.75,

      achievements: ["Bot Master", "Market Expert"]

    },

    "user-cyber-wolf": {

      username: "CyberWolf",

      rank: 4,

      tier: "Tier 3",

      joinDate: "Mar 2024",

      earnings: "$86.20",

      growth: "+4.1%",

      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=cyberwolf",

      totalSales: 289,

      teamSize: 54,

      nxcBalance: 1456.00,

      achievements: ["Community Champion"]

    },

    "user-quantum-pro": {

      username: "QuantumPro",

      rank: 5,

      tier: "Tier 3",

      joinDate: "Apr 2024",

      earnings: "$55.89",

      growth: "+3.8%",

      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=quantumpro",

      totalSales: 198,

      teamSize: 41,

      nxcBalance: 892.50,

      achievements: ["Quick Starter"]

    },

    "user-bitlord": {

      username: "BitLord",

      rank: 6,

      tier: "Tier 3",

      joinDate: "Apr 2024",

      earnings: "$55.56",

      growth: "+2.9%",

      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=bitlord",

      totalSales: 176,

      teamSize: 38,

      nxcBalance: 734.25,

      achievements: ["Consistent Performer"]

    },

    "user-flux-ninja": {

      username: "FluxNinja",

      rank: 10,

      tier: "Tier 2",

      joinDate: "May 2024",

      earnings: "$25.84",

      growth: "+1.5%",

      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=fluxninja",

      totalSales: 92,

      teamSize: 23,

      nxcBalance: 456.00,

      achievements: ["New Talent"]

    }

  };



  const user = userProfiles[userId || ""] || {

    username: "Unknown User",

    rank: 0,

    tier: "Tier 1",

    joinDate: "Unknown",

    earnings: "$0.00",

    growth: "0%",

    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=unknown",

    totalSales: 0,

    teamSize: 0,

    nxcBalance: 0,

    achievements: []

  };



  return (

    <div className="min-h-screen bg-gradient-to-br from-[#0a0e1a] via-[#0d1520] to-[#0a0e1a] p-4 pb-24">

      {/* Back Button */}

      <Link 

        to="/"

        className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-6 transition-colors"

      >

        <ArrowLeft className="w-5 h-5" />

        <span>Back to Arena</span>

      </Link>



      {/* Profile Header */}

      <div className="bg-gradient-to-br from-purple-900/40 to-cyan-900/40 backdrop-blur-xl rounded-2xl p-6 border border-cyan-500/30 shadow-xl mb-6">

        <div className="flex items-start gap-4 mb-6">

          <div className="w-20 h-20 rounded-full border-4 border-cyan-500/30 overflow-hidden bg-gray-800">

            <img src={user.avatar} alt={user.username} className="w-full h-full object-cover" />

          </div>

          <div className="flex-1">

            <div className="flex items-center gap-3 mb-2">

              <h1 className="text-2xl font-bold text-white">{user.username}</h1>

              {user.rank <= 3 && (

                <Trophy className={`w-6 h-6 ${

                  user.rank === 1 ? "text-yellow-400" :

                  user.rank === 2 ? "text-gray-300" :

                  "text-orange-400"

                }`} />

              )}

            </div>

            <div className="flex items-center gap-4 text-sm">

              <span className="px-3 py-1 bg-purple-500/20 rounded-full text-purple-400 font-medium border border-purple-500/30">

                {user.tier}

              </span>

              <span className="text-gray-400 flex items-center gap-1">

                <Calendar className="w-4 h-4" />

                Joined {user.joinDate}

              </span>

            </div>

          </div>

        </div>



        {/* Rank Badge */}

        {user.rank > 0 && (

          <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">

            <div className="flex items-center justify-between">

              <span className="text-gray-400">Leaderboard Rank</span>

              <span className={`text-3xl font-bold ${

                user.rank === 1 ? "text-yellow-400" :

                user.rank === 2 ? "text-gray-300" :

                user.rank === 3 ? "text-orange-400" :

                "text-cyan-400"

              }`}>

                #{user.rank}

              </span>

            </div>

          </div>

        )}

      </div>



      {/* Stats Grid */}

      <div className="grid grid-cols-2 gap-4 mb-6">

        <div className="bg-gray-900/80 backdrop-blur-xl rounded-xl p-5 border border-green-500/20">

          <div className="flex items-center gap-2 mb-2">

            <TrendingUp className="w-5 h-5 text-green-400" />

            <span className="text-gray-400 text-sm">Weekly Earnings</span>

          </div>

          <div className="text-2xl font-bold text-green-400">{user.earnings}</div>

          <div className="text-sm text-green-400 mt-1">{user.growth}</div>

        </div>



        <div className="bg-gray-900/80 backdrop-blur-xl rounded-xl p-5 border border-cyan-500/20">

          <div className="flex items-center gap-2 mb-2">

            <Wallet className="w-5 h-5 text-cyan-400" />

            <span className="text-gray-400 text-sm">NXC Balance</span>

          </div>

          <div className="text-2xl font-bold text-cyan-400">

            {user.nxcBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}

          </div>

        </div>



        <div className="bg-gray-900/80 backdrop-blur-xl rounded-xl p-5 border border-purple-500/20">

          <div className="flex items-center gap-2 mb-2">

            <Award className="w-5 h-5 text-purple-400" />

            <span className="text-gray-400 text-sm">Total Sales</span>

          </div>

          <div className="text-2xl font-bold text-purple-400">{user.totalSales}</div>

        </div>



        <div className="bg-gray-900/80 backdrop-blur-xl rounded-xl p-5 border border-yellow-500/20">

          <div className="flex items-center gap-2 mb-2">

            <Users className="w-5 h-5 text-yellow-400" />

            <span className="text-gray-400 text-sm">Team Size</span>

          </div>

          <div className="text-2xl font-bold text-yellow-400">{user.teamSize}</div>

        </div>

      </div>



      {/* Achievements */}

      {user.achievements.length > 0 && (

        <div className="bg-gray-900/80 backdrop-blur-xl rounded-xl p-6 border border-cyan-500/20 mb-6">

          <h2 className="text-lg font-bold text-cyan-400 mb-4 flex items-center gap-2">

            <Award className="w-6 h-6" />

            Achievements

          </h2>

          <div className="flex flex-wrap gap-2">

            {user.achievements.map((achievement, index) => (

              <span

                key={index}

                className="px-3 py-2 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/30 rounded-lg text-purple-300 text-sm font-medium"

              >

                {achievement}

              </span>

            ))}

          </div>

        </div>

      )}



      {/* Performance Chart Placeholder */}

      <div className="bg-gray-900/80 backdrop-blur-xl rounded-xl p-6 border border-cyan-500/20">

        <h2 className="text-lg font-bold text-cyan-400 mb-4">Performance Overview</h2>

        <div className="h-40 bg-gray-800/30 rounded-lg flex items-center justify-center text-gray-500">

          Performance chart coming soon

        </div>

      </div>

    </div>

  );

}

