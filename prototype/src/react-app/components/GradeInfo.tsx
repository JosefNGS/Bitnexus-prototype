import { X, Star } from "lucide-react";

interface GradeInfoProps {
  onClose: () => void;
}

export default function GradeInfo({ onClose }: GradeInfoProps) {
  const grades = [
    { grade: 'S', color: 'from-yellow-400 to-yellow-600', textColor: 'text-yellow-900', description: 'Premium tier - Highest quality products with exceptional performance' },
    { grade: 'A', color: 'from-green-400 to-green-600', textColor: 'text-green-900', description: 'Excellent tier - High-quality products with strong performance' },
    { grade: 'B', color: 'from-blue-400 to-blue-600', textColor: 'text-blue-900', description: 'Good tier - Reliable products with solid performance' },
    { grade: 'C', color: 'from-purple-400 to-purple-600', textColor: 'text-purple-900', description: 'Average tier - Standard products with moderate performance' },
    { grade: 'D', color: 'from-orange-400 to-orange-600', textColor: 'text-orange-900', description: 'Below average tier - Products with lower performance' },
    { grade: 'F', color: 'from-red-400 to-red-600', textColor: 'text-red-900', description: 'Lowest tier - Products with minimal performance' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-cyan-500/30 shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gray-900/95 backdrop-blur-sm border-b border-cyan-500/20 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-cyan-400 flex items-center gap-2">
            <Star className="w-6 h-6" />
            Product Grade System
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-gray-800 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <p className="text-gray-300 mb-6">
            Products are graded from S (highest) to F (lowest) based on performance metrics, 
            user satisfaction, and conversion rates.
          </p>

          {grades.map((item) => (
            <div
              key={item.grade}
              className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/30"
            >
              <div className="flex items-center gap-4 mb-2">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${item.color} flex items-center justify-center shadow-lg`}>
                  <span className={`${item.textColor} font-bold text-xl`}>
                    {item.grade}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-semibold mb-1">Grade {item.grade}</h3>
                  <p className="text-gray-400 text-sm">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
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



