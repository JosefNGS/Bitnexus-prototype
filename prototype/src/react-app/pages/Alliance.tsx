import { Users, TrendingUp, Video, ExternalLink, DollarSign, HelpCircle } from "lucide-react";

import { useState } from "react";

import SystemHelpModal from "../components/SystemHelpModal";



export default function AlliancePage() {

  const [showHelpModal, setShowHelpModal] = useState(false);



  return (

    <div className="p-4 pb-24 space-y-6">

      {/* Header */}

      <div className="text-center py-6">

        <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">

          Alliance Command

        </h1>

        <p className="text-gray-400">Manage Your Network</p>

      </div>



      {/* Network Tier Progress */}

      <div className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/20 shadow-xl">

        <div className="flex items-center justify-between mb-4">

          <h2 className="text-lg font-bold text-purple-400">Network Tier</h2>

          <span className="px-3 py-1 bg-purple-500/20 rounded-full text-purple-400 text-sm font-semibold">

            Tier 4

          </span>

        </div>



        <div className="mb-4">

          <div className="flex justify-between text-sm mb-2">

            <span className="text-gray-400">Progress to Tier 5</span>

            <span className="text-purple-400 font-semibold">78%</span>

          </div>

          <div className="relative w-full h-3 bg-gray-700/50 rounded-full overflow-hidden">

            <div className="absolute left-0 top-0 h-full bg-gradient-to-r from-purple-500 to-purple-400 rounded-full" style={{ width: "78%" }}></div>

          </div>

        </div>



        <div className="grid grid-cols-2 gap-3">

          <div className="bg-gray-800/50 rounded-lg p-3 text-center">

            <div className="text-2xl font-bold text-cyan-400 mb-1">47</div>

            <div className="text-gray-400 text-xs">Active Agents</div>

          </div>

          <div className="bg-gray-800/50 rounded-lg p-3 text-center">

            <div className="text-2xl font-bold text-green-400 mb-1">$12.5K</div>

            <div className="text-gray-400 text-xs">Monthly Revenue</div>

          </div>

        </div>

      </div>



      {/* Quick Recruitment */}

      <button className="w-full bg-gradient-to-r from-cyan-600/20 to-cyan-600/5 border border-cyan-500/30 hover:border-cyan-500/50 text-cyan-400 font-semibold py-4 rounded-xl transition-all flex items-center justify-center gap-2">

        <Users className="w-5 h-5" />

        <span>Generate Invite Link</span>

      </button>



      {/* Live Commissions Ticker */}

      <div className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-green-500/20 shadow-xl">

        <div className="flex items-center justify-between mb-4">

          <h2 className="text-lg font-bold text-green-400">Live Commissions</h2>

          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>

        </div>



        <div className="space-y-3">

          <div className="bg-gray-800/50 rounded-lg p-3 flex items-center justify-between">

            <span className="text-white text-sm">Squad Alpha</span>

            <span className="text-green-400 font-semibold">+$45.00</span>

          </div>

          <div className="bg-gray-800/50 rounded-lg p-3 flex items-center justify-between">

            <span className="text-white text-sm">Direct Referral</span>

            <span className="text-green-400 font-semibold">+$28.50</span>

          </div>

          <div className="bg-gray-800/50 rounded-lg p-3 flex items-center justify-between">

            <span className="text-white text-sm">Squad Beta</span>

            <span className="text-green-400 font-semibold">+$19.75</span>

          </div>

        </div>

      </div>



      {/* Revenue Stats */}

      <div className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-cyan-500/20 shadow-xl">

        <h2 className="text-lg font-bold text-cyan-400 mb-4">Team Performance</h2>

        

        <div className="bg-gray-800/50 rounded-xl p-4 mb-3">

          <div className="flex items-center justify-between mb-2">

            <span className="text-gray-400 text-sm">Total Downline Revenue</span>

            <TrendingUp className="w-4 h-4 text-green-400" />

          </div>

          <div className="text-3xl font-bold text-white">$47,892</div>

          <div className="text-green-400 text-sm mt-1">+23% this month</div>

        </div>



        <button className="w-full bg-gray-800/50 hover:bg-gray-800 border border-cyan-500/30 text-cyan-400 font-medium py-3 rounded-xl transition-all">

          Squad Management

        </button>

      </div>



      {/* Community Hub */}

      <div className="grid grid-cols-2 gap-4">

        <button className="bg-gradient-to-br from-purple-600/20 to-purple-600/5 border border-purple-500/30 rounded-xl p-6 hover:border-purple-500/50 transition-all">

          <ExternalLink className="w-8 h-8 text-purple-400 mb-2 mx-auto" />

          <div className="text-white font-semibold text-sm">Alliance Forum</div>

        </button>

        

        <button className="bg-gradient-to-br from-cyan-600/20 to-cyan-600/5 border border-cyan-500/30 rounded-xl p-6 hover:border-cyan-500/50 transition-all">

          <Video className="w-8 h-8 text-cyan-400 mb-2 mx-auto" />

          <div className="text-white font-semibold text-sm">Host Meeting</div>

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

