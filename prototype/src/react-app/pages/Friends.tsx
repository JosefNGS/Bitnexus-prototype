import { MessageCircle, HelpCircle } from "lucide-react";

import { useState } from "react";

import SystemHelpModal from "../components/SystemHelpModal";



const friends = [

  { id: 1, name: "Sarah Chen", username: "TKR-CYBERX", status: "online", avatar: "SC" },

  { id: 2, name: "Marcus Vale", username: "TKR-NEXUS", status: "online", avatar: "MV" },

  { id: 3, name: "Elena Rodriguez", username: "TKR-QUANTUM", status: "offline", avatar: "ER" },

  { id: 4, name: "James Mitchell", username: "TKR-ALPHA", status: "offline", avatar: "JM" },

  { id: 5, name: "Sophia Lin", username: "TKR-OMEGA", status: "online", avatar: "SL" },

];



export default function FriendsPage() {

  const [showHelpModal, setShowHelpModal] = useState(false);



  return (

    <div className="p-4 pb-24 space-y-6">

      {/* Header */}

      <div className="text-center py-6">

        <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">

          Friends

        </h1>

        <p className="text-gray-400">Your Network Contacts</p>

      </div>



      {/* Online Status Summary */}

      <div className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-cyan-500/20 shadow-xl">

        <div className="flex items-center justify-between">

          <span className="text-gray-400">Network Status</span>

          <div className="flex items-center gap-2">

            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>

            <span className="text-green-400 font-semibold">

              {friends.filter(f => f.status === "online").length} Online

            </span>

          </div>

        </div>

      </div>



      {/* Friends List */}

      <div className="space-y-3">

        {friends.map((friend) => (

          <div

            key={friend.id}

            className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-5 border border-gray-700/30 hover:border-cyan-500/30 transition-all shadow-xl"

          >

            <div className="flex items-center gap-4">

              <div className="relative">

                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center">

                  <span className="text-white font-bold text-lg">{friend.avatar}</span>

                </div>

                {friend.status === "online" && (

                  <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-400 rounded-full border-2 border-gray-900"></div>

                )}

                {friend.status === "offline" && (

                  <div className="absolute bottom-0 right-0 w-4 h-4 bg-gray-600 rounded-full border-2 border-gray-900"></div>

                )}

              </div>



              <div className="flex-1 min-w-0">

                <h3 className="text-white font-bold">{friend.name}</h3>

                <p className="text-cyan-400 text-sm">{friend.username}</p>

                <span className={`text-xs ${friend.status === "online" ? "text-green-400" : "text-gray-500"}`}>

                  {friend.status === "online" ? "Online" : "Offline"}

                </span>

              </div>



              <button className="bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/30 p-3 rounded-xl transition-all">

                <MessageCircle className="w-5 h-5 text-cyan-400" />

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

