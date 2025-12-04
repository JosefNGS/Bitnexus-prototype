import { useState } from "react";

import { Sparkles, Image, Video, FileText, Copy, Share2, HelpCircle } from "lucide-react";

import SystemHelpModal from "../components/SystemHelpModal";



export default function CreatorCommandPage() {

  const [contentType, setContentType] = useState<"text" | "picture" | "video">("text");

  const [isGenerating, setIsGenerating] = useState(false);

  const [generatedContent, setGeneratedContent] = useState<string | null>(null);

  const [showHelpModal, setShowHelpModal] = useState(false);



  const handleGenerate = () => {

    setIsGenerating(true);

    setGeneratedContent(null);

    

    // Simulate generation

    setTimeout(() => {

      if (contentType === "text") {

        setGeneratedContent("🚀 XMEV Bot is revolutionizing automated trading! Join 1,247+ users earning 1.2% daily ROI. Limited spots available. #CryptoTrading #PassiveIncome");

      } else if (contentType === "picture") {

        setGeneratedContent("https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600");

      } else {

        setGeneratedContent("video_generated");

      }

      setIsGenerating(false);

    }, 2000);

  };



  return (

    <div className="p-4 pb-24 space-y-6">

      {/* Header */}

      <div className="text-center py-6">

        <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">

          Creator Command

        </h1>

        <p className="text-gray-400">AI-Powered Content Studio</p>

      </div>



      {/* Analytics Summary */}

      <div className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/20 shadow-xl">

        <h2 className="text-lg font-bold text-purple-400 mb-4">Creator Analytics</h2>

        <div className="grid grid-cols-2 gap-4">

          <div className="bg-gray-800/50 rounded-xl p-4 text-center">

            <div className="text-3xl font-bold text-cyan-400 mb-1">1,247</div>

            <div className="text-gray-400 text-sm">Total Link Clicks</div>

          </div>

          <div className="bg-gray-800/50 rounded-xl p-4 text-center">

            <div className="text-3xl font-bold text-green-400 mb-1">$892</div>

            <div className="text-gray-400 text-sm">Est. Commissions</div>

          </div>

        </div>

      </div>



      {/* Target Product Selector */}

      <div className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-cyan-500/20 shadow-xl">

        <label className="block text-cyan-400 font-semibold mb-3">Target Product</label>

        <select className="w-full bg-gray-800/50 border border-cyan-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all">

          <option>XMEV Bot</option>

          <option>CyberX Analytics</option>

          <option>NexTrade Pro</option>

          <option>Quantum Signal</option>

        </select>

      </div>



      {/* Content Type Selector */}

      <div className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-cyan-500/20 shadow-xl">

        <label className="block text-cyan-400 font-semibold mb-3">Content Type</label>

        <div className="grid grid-cols-3 gap-3">

          <button

            onClick={() => setContentType("text")}

            className={`flex flex-col items-center gap-2 p-4 rounded-xl transition-all ${

              contentType === "text"

                ? "bg-cyan-500/20 border-2 border-cyan-500"

                : "bg-gray-800/50 border border-gray-700/30 hover:border-cyan-500/30"

            }`}

          >

            <FileText className={`w-6 h-6 ${contentType === "text" ? "text-cyan-400" : "text-gray-400"}`} />

            <span className={`text-sm font-medium ${contentType === "text" ? "text-cyan-400" : "text-gray-400"}`}>

              Text

            </span>

          </button>



          <button

            onClick={() => setContentType("picture")}

            className={`flex flex-col items-center gap-2 p-4 rounded-xl transition-all ${

              contentType === "picture"

                ? "bg-cyan-500/20 border-2 border-cyan-500"

                : "bg-gray-800/50 border border-gray-700/30 hover:border-cyan-500/30"

            }`}

          >

            <Image className={`w-6 h-6 ${contentType === "picture" ? "text-cyan-400" : "text-gray-400"}`} />

            <span className={`text-sm font-medium ${contentType === "picture" ? "text-cyan-400" : "text-gray-400"}`}>

              Picture

            </span>

          </button>



          <button

            onClick={() => setContentType("video")}

            className={`flex flex-col items-center gap-2 p-4 rounded-xl transition-all ${

              contentType === "video"

                ? "bg-cyan-500/20 border-2 border-cyan-500"

                : "bg-gray-800/50 border border-gray-700/30 hover:border-cyan-500/30"

            }`}

          >

            <Video className={`w-6 h-6 ${contentType === "video" ? "text-cyan-400" : "text-gray-400"}`} />

            <span className={`text-sm font-medium ${contentType === "video" ? "text-cyan-400" : "text-gray-400"}`}>

              Video

            </span>

          </button>

        </div>

      </div>



      {/* Terminal Simulator */}

      <div className="bg-gray-900 rounded-2xl p-6 border border-cyan-500/20 shadow-xl font-mono text-sm">

        <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-700">

          <div className="w-3 h-3 rounded-full bg-red-500"></div>

          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>

          <div className="w-3 h-3 rounded-full bg-green-500"></div>

          <span className="text-gray-500 ml-2">Processing Terminal</span>

        </div>



        {isGenerating ? (

          <div className="space-y-2 text-cyan-400">

            <div className="flex items-center gap-2">

              <span className="animate-pulse">●</span>

              <span>Initializing AI workflow...</span>

            </div>

            <div className="flex items-center gap-2">

              <span className="animate-pulse">●</span>

              <span>Reading input data...</span>

            </div>

            <div className="flex items-center gap-2">

              <span className="animate-pulse">●</span>

              <span>Reading input data...</span>

            </div>

            <div className="flex items-center gap-2">

              <span className="animate-pulse">●</span>

              <span>Logging into PostgreSQL...</span>

            </div>

          </div>

        ) : generatedContent ? (

          <div className="text-green-400">

            <div className="mb-2">✓ Generation complete</div>

            <div className="text-gray-400">→ Content ready for distribution</div>

          </div>

        ) : (

          <div className="text-gray-500">

            Ready to generate {contentType} content...

          </div>

        )}

      </div>



      {/* Generated Content Result */}

      {generatedContent && contentType === "text" && (

        <div className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-green-500/20 shadow-xl">

          <div className="flex items-center justify-between mb-4">

            <h3 className="text-green-400 font-bold">Generated Content</h3>

            <Sparkles className="w-5 h-5 text-green-400" />

          </div>

          <div className="bg-gray-800/50 rounded-xl p-4 mb-4">

            <p className="text-white">{generatedContent}</p>

          </div>

          <div className="flex gap-2">

            <button className="flex-1 bg-cyan-500/20 border border-cyan-500/30 hover:border-cyan-500/50 text-cyan-400 font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2">

              <Copy className="w-4 h-4" />

              Copy

            </button>

            <button className="flex-1 bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2">

              <Share2 className="w-4 h-4" />

              Post

            </button>

          </div>

        </div>

      )}



      {generatedContent && contentType === "picture" && (

        <div className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl overflow-hidden border border-green-500/20 shadow-xl">

          <img src={generatedContent} alt="Generated" className="w-full h-64 object-cover" />

          <div className="p-4 flex gap-2">

            <button className="flex-1 bg-cyan-500/20 border border-cyan-500/30 hover:border-cyan-500/50 text-cyan-400 font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2">

              <Copy className="w-4 h-4" />

              Copy

            </button>

            <button className="flex-1 bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2">

              <Share2 className="w-4 h-4" />

              Post

            </button>

          </div>

        </div>

      )}



      {/* Generate Button */}

      <button

        onClick={handleGenerate}

        disabled={isGenerating}

        className="w-full bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-600 disabled:from-gray-600 disabled:to-gray-600 text-white font-semibold py-4 rounded-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg disabled:cursor-not-allowed flex items-center justify-center gap-2"

      >

        <Sparkles className="w-5 h-5" />

        <span>{isGenerating ? "Generating..." : "Generate Content"}</span>

      </button>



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

