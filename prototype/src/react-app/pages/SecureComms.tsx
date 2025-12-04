import { useState } from "react";

import { Send, Shield, HelpCircle } from "lucide-react";

import SystemHelpModal from "../components/SystemHelpModal";



const mockMessages = [

  { id: 1, text: "Hey, checking in on the latest bot performance", sender: "other", time: "2:45 PM" },

  { id: 2, text: "Looking great! Up 12% this week", sender: "me", time: "2:47 PM" },

  { id: 3, text: "That's excellent news. Any tips for optimization?", sender: "other", time: "2:48 PM" },

  { id: 4, text: "Sure! Let's schedule a call to discuss strategies", sender: "me", time: "2:50 PM" },

];



export default function SecureCommsPage() {

  const [message, setMessage] = useState("");

  const [showHelpModal, setShowHelpModal] = useState(false);



  const handleSend = () => {

    if (message.trim()) {

      // Handle send message

      setMessage("");

    }

  };



  return (

    <div className="flex flex-col h-screen bg-gradient-to-br from-[#0a0e1a] via-[#0d1520] to-[#0a0e1a]">

      {/* Header */}

      <div className="bg-gray-900/80 backdrop-blur-xl border-b border-cyan-500/20 p-4">

        <div className="max-w-md mx-auto">

          <div className="flex items-center gap-3">

            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center">

              <span className="text-white font-bold">SC</span>

            </div>

            <div className="flex-1">

              <h2 className="text-white font-bold">Sarah Chen</h2>

              <div className="flex items-center gap-2 text-sm">

                <div className="w-2 h-2 bg-green-400 rounded-full"></div>

                <span className="text-green-400">Online</span>

              </div>

            </div>

            <div className="flex items-center gap-1 px-3 py-1 bg-green-500/20 rounded-full">

              <Shield className="w-4 h-4 text-green-400" />

              <span className="text-green-400 text-xs font-semibold">E2E Encrypted</span>

            </div>

          </div>

        </div>

      </div>



      {/* Messages */}

      <div className="flex-1 overflow-y-auto p-4 pb-24">

        <div className="max-w-md mx-auto space-y-4">

          {mockMessages.map((msg) => (

            <div

              key={msg.id}

              className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}

            >

              <div className={`max-w-[80%] ${msg.sender === "me" ? "order-2" : ""}`}>

                <div

                  className={`rounded-2xl p-4 ${

                    msg.sender === "me"

                      ? "bg-gradient-to-r from-purple-600 to-purple-500 text-white"

                      : "bg-gray-800/80 text-white"

                  }`}

                >

                  <p>{msg.text}</p>

                </div>

                <p className={`text-xs text-gray-500 mt-1 ${msg.sender === "me" ? "text-right" : ""}`}>

                  {msg.time}

                </p>

              </div>

            </div>

          ))}

        </div>

      </div>



      {/* Input Area */}

      <div className="bg-gray-900/80 backdrop-blur-xl border-t border-cyan-500/20 p-4 fixed bottom-0 left-0 right-0">

        <div className="max-w-md mx-auto flex gap-2">

          <input

            type="text"

            value={message}

            onChange={(e) => setMessage(e.target.value)}

            onKeyPress={(e) => e.key === "Enter" && handleSend()}

            placeholder="Type a message..."

            className="flex-1 bg-gray-800/50 border border-cyan-500/30 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"

          />

          <button

            onClick={handleSend}

            className="bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white p-3 rounded-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"

          >

            <Send className="w-6 h-6" />

          </button>

        </div>

      </div>



      {/* Help Button - Positioned above input */}

      <div className="fixed bottom-20 left-0 right-0 p-4">

        <div className="max-w-md mx-auto">

          <button 

            onClick={() => setShowHelpModal(true)}

            className="w-full bg-gray-800/50 hover:bg-gray-800 border border-cyan-500/30 text-cyan-400 font-medium py-3 rounded-xl transition-all flex items-center justify-center gap-2"

          >

            <HelpCircle className="w-5 h-5" />

            <span>How-To Guide</span>

          </button>

        </div>

      </div>



      {/* System Help Modal */}

      <SystemHelpModal 

        isOpen={showHelpModal}

        onClose={() => setShowHelpModal(false)}

      />

    </div>

  );

}

