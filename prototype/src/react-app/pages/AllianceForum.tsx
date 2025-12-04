import { useEffect, useState } from "react";

import { Plus, Flame, MessageCircle, HelpCircle } from "lucide-react";

import SystemHelpModal from "../components/SystemHelpModal";



interface Thread {

  id: number;

  user_id: number;

  title: string;

  category: string;

  exhorts: number;

  reply_count: number;

  created_at: string;

}



export default function AllianceForumPage() {

  const [threads, setThreads] = useState<Thread[]>([]);

  const [showHelpModal, setShowHelpModal] = useState(false);



  useEffect(() => {

    fetch("/api/forum/threads")

      .then(res => res.json())

      .then(setThreads);

  }, []);



  const getCategoryStyle = (category: string) => {

    if (category === "wealth-gold") {

      return "border-yellow-500/50 bg-yellow-500/10";

    }

    return "border-cyan-500/30 bg-cyan-500/5";

  };



  const getTimeAgo = (dateString: string) => {

    const date = new Date(dateString);

    const now = new Date();

    const diffMs = now.getTime() - date.getTime();

    const diffMins = Math.floor(diffMs / 60000);

    const diffHours = Math.floor(diffMins / 60);

    

    if (diffHours < 1) return `${diffMins}m ago`;

    if (diffHours < 24) return `${diffHours}h ago`;

    return `${Math.floor(diffHours / 24)}d ago`;

  };



  return (

    <div className="p-4 pb-24 space-y-6">

      {/* Header */}

      <div className="text-center py-6">

        <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">

          Alliance Forum

        </h1>

        <p className="text-gray-400">Community Discussion Hub</p>

      </div>



      {/* New Thread Button */}

      <button className="w-full bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white font-semibold py-4 rounded-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg flex items-center justify-center gap-2">

        <Plus className="w-5 h-5" />

        <span>Start New Thread</span>

      </button>



      {/* Thread List */}

      <div className="space-y-3">

        {threads.map((thread) => (

          <div

            key={thread.id}

            className={`bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-5 border-2 ${getCategoryStyle(thread.category)} shadow-xl hover:scale-[1.01] transition-all cursor-pointer`}

          >

            <div className="flex items-start gap-4">

              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center flex-shrink-0">

                <span className="text-white font-bold text-sm">A</span>

              </div>



              <div className="flex-1 min-w-0">

                <h3 className="text-white font-bold mb-1 line-clamp-2">{thread.title}</h3>

                

                <div className="flex items-center gap-2 mb-2">

                  <span className="text-cyan-400 text-sm">Alex M.</span>

                  <span className="text-gray-500 text-sm">·</span>

                  <div className="flex items-center gap-1">

                    <Flame className="w-4 h-4 text-orange-400 fill-current" />

                    <span className="text-orange-400 text-sm font-semibold">{thread.exhorts} Exhorts</span>

                  </div>

                </div>



                {thread.category === "wealth-gold" && (

                  <span className="inline-block px-2 py-1 bg-yellow-500/20 border border-yellow-500/40 rounded text-yellow-400 text-xs font-semibold">

                    in wealth-gold

                  </span>

                )}



                <div className="flex items-center gap-4 mt-3 text-sm text-gray-400">

                  <div className="flex items-center gap-1">

                    <MessageCircle className="w-4 h-4" />

                    <span>{thread.reply_count} Replies</span>

                  </div>

                  <span>{getTimeAgo(thread.created_at)}</span>

                </div>

              </div>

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

