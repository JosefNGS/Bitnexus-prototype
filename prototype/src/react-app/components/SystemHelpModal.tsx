import { X } from "lucide-react";

interface SystemHelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SystemHelpModal({ isOpen, onClose }: SystemHelpModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-cyan-500/30 shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gray-900/95 backdrop-blur-sm border-b border-cyan-500/20 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-cyan-400">How-To Guide</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-gray-800 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">Getting Started</h3>
            <p className="text-gray-300">
              Welcome to BitNexus Academy! Use this guide to learn how to navigate and master the platform.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-2">Live Events</h3>
            <p className="text-gray-300">
              Join scheduled live sessions to learn from experts. Click "Join Zoom Room" when an event is live or about to start.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-2">Course Library</h3>
            <p className="text-gray-300">
              Browse courses by difficulty level. Start with Beginner courses and progress to Advanced topics as you master the platform.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-2">Need More Help?</h3>
            <p className="text-gray-300">
              Contact support or check the documentation for detailed guides on each feature.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-gray-900/95 backdrop-blur-sm border-t border-cyan-500/20 p-6">
          <button
            onClick={onClose}
            className="w-full bg-cyan-500/20 border border-cyan-500/30 hover:border-cyan-500/50 text-cyan-400 font-semibold py-3 rounded-xl transition-all"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}



