import { useEffect, useState } from "react";

import { TrendingUp, TrendingDown, Trophy, HelpCircle } from "lucide-react";

import { Link } from "react-router";

import SystemHelpModal from "../components/SystemHelpModal";



interface LeaderboardEntry {

  rank: number;

  userId: string;

  username: string;

  earnings: string;

  growth: string;

}



interface NetworkStatus {

  activeNodes: number;

  volatility: string;

  volatilityTrends: string[];

}



export default function GlobalArenaPage() {

  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);

  const [networkStatus, setNetworkStatus] = useState<NetworkStatus | null>(null);

  const [showHelpModal, setShowHelpModal] = useState(false);



  useEffect(() => {

    fetch("/api/leaderboard")

      .then(res => res.json())

      .then(data => setLeaderboard(data));



    fetch("/api/network/status")

      .then(res => res.json())

      .then(data => setNetworkStatus(data));

  }, []);



  return (

    <div className="p-4 pb-24 space-y-6">

      {/* Header */}

      <div className="text-center py-6">

        <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">

          Global Arena

        </h1>

        <p className="text-gray-400">The Network Town Square</p>

      </div>



      {/* Network Status Card */}

      <div className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-cyan-500/20 shadow-xl">

        <div className="flex items-center justify-between mb-4">

          <h2 className="text-lg font-bold text-cyan-400">Network Status</h2>

          <div className="px-3 py-1 bg-cyan-500/20 rounded-full text-cyan-400 text-sm font-semibold">

            {networkStatus?.activeNodes || 0} Active Nodes

          </div>

        </div>



        {/* Global Market Pulse */}

        <div className="bg-gray-800/50 rounded-xl p-4 space-y-3">

          <div className="flex items-center justify-between">

            <span className="text-gray-400 text-sm">Global Market Pulse</span>

            <span className={`font-semibold ${

              networkStatus?.volatility === "High" ? "text-red-400" : "text-green-400"

            }`}>

              {networkStatus?.volatility || "Loading..."}

            </span>

          </div>

          

          <div className="space-y-2">

            {["Volatility", "Volatility trends", "Volatility"].map((label, i) => (

              <div key={i} className="flex items-center justify-between text-sm">

                <span className="text-gray-500">{label}</span>

                <div className="flex items-center gap-2">

                  {networkStatus?.volatilityTrends[i] === "High" ? (

                    <>

                      <span className="text-red-400">High</span>

                      <TrendingUp className="w-4 h-4 text-red-400" />

                    </>

                  ) : (

                    <>

                      <span className="text-green-400">Low</span>

                      <TrendingDown className="w-4 h-4 text-green-400" />

                    </>

                  )}

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>



      {/* Weekly Leaderboard */}

      <div className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/20 shadow-xl">

        <div className="flex items-center justify-between mb-6">

          <div className="flex items-center gap-2">

            <Trophy className="w-6 h-6 text-yellow-400" />

            <h2 className="text-lg font-bold text-purple-400">Weekly Leaderboard</h2>

          </div>

          <span className="text-gray-500 text-sm">Top 10 Users</span>

        </div>



        <div className="space-y-3">

          {leaderboard.map((entry) => (

            <Link

              key={entry.rank}

              to={`/profile/${entry.userId}`}

              className="bg-gradient-to-r from-gray-800/50 to-gray-800/20 rounded-xl p-4 border border-gray-700/30 hover:border-purple-500/30 transition-all block"

            >

              <div className="flex items-center justify-between">

                <div className="flex items-center gap-4">

                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${

                    entry.rank === 1 ? "bg-gradient-to-br from-yellow-400 to-yellow-600 text-gray-900" :

                    entry.rank === 2 ? "bg-gradient-to-br from-gray-300 to-gray-500 text-gray-900" :

                    entry.rank === 3 ? "bg-gradient-to-br from-orange-400 to-orange-600 text-gray-900" :

                    "bg-gray-700/50 text-gray-400"

                  }`}>

                    {entry.rank}

                  </div>

                  <span className="text-white font-medium hover:text-cyan-400 transition-colors">{entry.username}</span>

                </div>

                <div className="text-right">

                  <div className="text-cyan-400 font-semibold">{entry.earnings}</div>

                  <div className="text-green-400 text-sm">{entry.growth}</div>

                </div>

              </div>

            </Link>

          ))}

        </div>

      </div>



      {/* Quick Actions */}

      <div className="grid grid-cols-2 gap-4">

        <button className="bg-gradient-to-br from-purple-600/20 to-purple-600/5 border border-purple-500/30 rounded-xl p-6 hover:border-purple-500/50 transition-all">

          <MessageSquare className="w-8 h-8 text-purple-400 mb-2 mx-auto" />

          <div className="text-white font-semibold text-sm">Alliance Forum</div>

        </button>

        

        <button className="bg-gradient-to-br from-cyan-600/20 to-cyan-600/5 border border-cyan-500/30 rounded-xl p-6 hover:border-cyan-500/50 transition-all">

          <Lock className="w-8 h-8 text-cyan-400 mb-2 mx-auto" />

          <div className="text-white font-semibold text-sm">Secure Comms</div>

        </button>

      </div>



      {/* Help Button */}

      <button 

        onClick={() => setShowHelpModal(true)}

        className="w-full bg-gray-800/50 hover:bg-gray-800 border border-cyan-500/30 text-cyan-400 font-medium py-3 rounded-xl transition-all flex items-center justify-center gap-2"

      >

        <HelpCircle className="w-5 h-5" />

        <span>How-To Guide</span>

      </button>



      {/* System Help Modal */}

      <SystemHelpModal 

        isOpen={showHelpModal}

        onClose={() => setShowHelpModal(false)}

      />

    </div>

  );

}



function MessageSquare(props: React.SVGProps<SVGSVGElement>) {

  return (

    <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">

      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />

    </svg>

  );

}



function Lock(props: React.SVGProps<SVGSVGElement>) {

  return (

    <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">

      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />

    </svg>

  );

}

