import { Link, Copy, QrCode, Settings, HelpCircle } from "lucide-react";

import { useState } from "react";

import SystemHelpModal from "../components/SystemHelpModal";



const mockLinks = [

  { id: 1, name: "XMEV Bot Campaign", clicks: 1247, conversions: 34, earned: "$512.00" },

  { id: 2, name: "CyberX Analytics", clicks: 892, conversions: 18, earned: "$324.50" },

  { id: 3, name: "NexTrade Pro", clicks: 654, conversions: 12, earned: "$198.00" },

];



export default function AffiliateManagerPage() {

  const [showHelpModal, setShowHelpModal] = useState(false);



  return (

    <div className="p-4 pb-24 space-y-6">

      {/* Header */}

      <div className="text-center py-6">

        <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">

          Affiliate Manager

        </h1>

        <p className="text-gray-400">Track Your Campaigns</p>

      </div>



      {/* Performance Summary */}

      <div className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/20 shadow-xl">

        <h2 className="text-lg font-bold text-purple-400 mb-4">Overall Performance</h2>

        <div className="grid grid-cols-3 gap-3">

          <div className="bg-gray-800/50 rounded-lg p-3 text-center">

            <div className="text-xl font-bold text-cyan-400">2,793</div>

            <div className="text-gray-400 text-xs">Total Clicks</div>

          </div>

          <div className="bg-gray-800/50 rounded-lg p-3 text-center">

            <div className="text-xl font-bold text-green-400">64</div>

            <div className="text-gray-400 text-xs">Conversions</div>

          </div>

          <div className="bg-gray-800/50 rounded-lg p-3 text-center">

            <div className="text-xl font-bold text-yellow-400">$1,034</div>

            <div className="text-gray-400 text-xs">Total Earned</div>

          </div>

        </div>

      </div>



      {/* Active Campaigns */}

      <div className="space-y-4">

        <h2 className="text-lg font-bold text-white">Active Campaigns</h2>

        

        {mockLinks.map((link) => (

          <div

            key={link.id}

            className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-5 border border-cyan-500/20 shadow-xl"

          >

            <div className="flex items-start justify-between mb-4">

              <div>

                <h3 className="text-white font-bold mb-1">{link.name}</h3>

                <div className="flex items-center gap-2 text-sm text-gray-400">

                  <Link className="w-4 h-4" />

                  <span>Campaign Link Active</span>

                </div>

              </div>

            </div>



            <div className="grid grid-cols-3 gap-3 mb-4">

              <div className="bg-gray-800/50 rounded-lg p-3 text-center">

                <div className="text-lg font-bold text-cyan-400">{link.clicks}</div>

                <div className="text-gray-400 text-xs">Clicks</div>

              </div>

              <div className="bg-gray-800/50 rounded-lg p-3 text-center">

                <div className="text-lg font-bold text-purple-400">{link.conversions}</div>

                <div className="text-gray-400 text-xs">Conv</div>

              </div>

              <div className="bg-gray-800/50 rounded-lg p-3 text-center">

                <div className="text-lg font-bold text-green-400">{link.earned}</div>

                <div className="text-gray-400 text-xs">Earned</div>

              </div>

            </div>



            <div className="flex gap-2">

              <button className="flex-1 bg-gray-800/50 hover:bg-gray-800 border border-cyan-500/30 text-cyan-400 font-medium py-2 rounded-lg transition-all flex items-center justify-center gap-2 text-sm">

                <Copy className="w-4 h-4" />

                Copy

              </button>

              <button className="flex-1 bg-gray-800/50 hover:bg-gray-800 border border-cyan-500/30 text-cyan-400 font-medium py-2 rounded-lg transition-all flex items-center justify-center gap-2 text-sm">

                <QrCode className="w-4 h-4" />

                QR Code

              </button>

              <button className="flex-1 bg-gray-800/50 hover:bg-gray-800 border border-cyan-500/30 text-cyan-400 font-medium py-2 rounded-lg transition-all flex items-center justify-center gap-2 text-sm">

                <Settings className="w-4 h-4" />

                Edit

              </button>

            </div>

          </div>

        ))}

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

