import { useState } from "react";
import { useNavigate } from "react-router";
import { Star, Users, TrendingUp, Upload, HelpCircle, Info, Link as LinkIcon, Loader2 } from "lucide-react";

import GradeInfo from "../components/GradeInfo";
import SystemHelpModal from "../components/SystemHelpModal";
import LinkCustomizationModal from "../components/LinkCustomizationModal";
import { useProducts } from "@/react-app/hooks/useProducts";
import { productsService } from "@/react-app/services/products";
import { LoadingSpinner } from "@/react-app/components/LoadingSpinner";
import { SkeletonCard } from "@/react-app/components/SkeletonLoader";
import { getGradeColor, getGradeTextColor, sortProductsByGrade } from "../utils/gradeUtils";
import { formatCurrency, formatPercentage } from "@/react-app/utils";
import type { Product } from "@/react-app/types";

export default function MarketplacePage() {
  const navigate = useNavigate();
  const { products, loading, error, pagination } = useProducts();
  const [activeTab, setActiveTab] = useState<string>("all");
  const [showGradeInfo, setShowGradeInfo] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showLinkModal, setShowLinkModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Filter products
  const filteredProducts = products.filter((p) => {
    const matchesCategory = activeTab === "all" || p.category === activeTab;
    const matchesSearch = !searchQuery || 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const sortedProducts = sortProductsByGrade(filteredProducts);

  const handleGenerateLink = (product: Product) => {
    setSelectedProduct(product);
    setShowLinkModal(true);
  };

  const handleLinkCreated = (linkId: string) => {
    // Optionally navigate to affiliate manager
    // navigate('/affiliate');
  };



  const filteredProducts = products.filter(p => p.category === activeTab);



  if (error) {
    return (
      <div className="p-4 pb-24 flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-red-400 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-xl"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 pb-24 lg:pb-8 space-y-6">

      {/* Header */}

      <div className="text-center py-6">

        <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">

          Marketplace

        </h1>

        <p className="text-gray-400">Premium Products to Promote</p>

        

        {/* Grade Info Button */}

        <button

          onClick={() => setShowGradeInfo(true)}

          className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 hover:border-cyan-500/50 text-cyan-400 font-medium rounded-lg transition-all"

        >

          <Info className="w-4 h-4" />

          <span className="text-sm">Understanding Product Grades</span>

        </button>

      </div>



      {/* Tabs */}

      <div className="flex gap-2 bg-gray-900/50 p-1 rounded-xl border border-gray-700/30">

        <button

          onClick={() => setActiveTab("partner")}

          className={`flex-1 py-3 rounded-lg font-semibold transition-all ${

            activeTab === "partner"

              ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"

              : "text-gray-400 hover:text-white"

          }`}

        >

          Partner Offers

        </button>

        <button

          onClick={() => setActiveTab("my")}

          className={`flex-1 py-3 rounded-lg font-semibold transition-all ${

            activeTab === "my"

              ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"

              : "text-gray-400 hover:text-white"

          }`}

        >

          My Products

        </button>

      </div>



      {/* Product Grid */}

      <div className="space-y-4">

        {loading ? (
          <div className="grid grid-cols-1 gap-4">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : sortedProducts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-400">No products found</p>
          </div>
        ) : (
          sortedProducts.map((product) => (

          <div

            key={product.id}

            className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl overflow-hidden border border-gray-700/30 hover:border-cyan-500/30 transition-all shadow-xl"

          >

            <div className="relative h-40 overflow-hidden bg-gray-800">

              <img

                src={product.image_url}

                alt={product.name}

                className="w-full h-full object-cover opacity-60"

              />

              <div className={`absolute top-3 left-3 px-4 py-2 bg-gradient-to-r ${getGradeColor(product.grade)} backdrop-blur-sm rounded-xl shadow-lg border border-white/20`}>

                <span className={`${getGradeTextColor(product.grade)} font-bold text-lg flex items-center gap-1.5`}>

                  <Star className="w-5 h-5 fill-current drop-shadow-md" />

                  {product.grade}

                </span>

              </div>

            </div>



            <div className="p-5">

              <h3 className="text-xl font-bold text-white mb-2">{product.name}</h3>

              <p className="text-gray-400 text-sm mb-4">{product.description}</p>



              <div className="grid grid-cols-3 gap-3 mb-4">

                <div className="bg-gray-800/50 rounded-lg p-3 text-center">

                  <div className="text-green-400 font-bold text-lg">{product.daily_roi}%</div>

                  <div className="text-gray-500 text-xs">Daily ROI</div>

                </div>

                <div className="bg-gray-800/50 rounded-lg p-3 text-center">

                  <div className="text-purple-400 font-bold text-lg">{product.commission_rate}%</div>

                  <div className="text-gray-500 text-xs">Commission</div>

                </div>

                <div className="bg-gray-800/50 rounded-lg p-3 text-center">

                  <div className="text-cyan-400 font-bold text-lg flex items-center justify-center gap-1">

                    <Users className="w-4 h-4" />

                    {product.user_count}

                  </div>

                  <div className="text-gray-500 text-xs">Users</div>

                </div>

              </div>



              <button 
                onClick={() => handleGenerateLink(product)}
                className="w-full bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white font-semibold py-3 rounded-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
              >
                Get Link
              </button>

            </div>

          </div>

          ))
        )}

      </div>



      {/* Upload Product CTA */}

      <button className="w-full bg-gradient-to-r from-cyan-600/20 to-cyan-600/5 border border-cyan-500/30 hover:border-cyan-500/50 text-cyan-400 font-semibold py-4 rounded-xl transition-all flex items-center justify-center gap-2">

        <Upload className="w-5 h-5" />

        <span>Upload New Product</span>

      </button>



      {/* Help Button */}

      <button 

        onClick={() => setShowHelpModal(true)}

        className="w-full bg-gray-800/50 hover:bg-gray-800 border border-cyan-500/30 text-cyan-400 font-medium py-3 rounded-xl transition-all flex items-center justify-center gap-2"

      >

        <HelpCircle className="w-5 h-5" />

        <span>How-To Guide</span>

      </button>



      {/* Grade Info Modal */}

      {showGradeInfo && <GradeInfo onClose={() => setShowGradeInfo(false)} />}

      

      {/* System Help Modal */}

      <SystemHelpModal 

        isOpen={showHelpModal}

        onClose={() => setShowHelpModal(false)}

      />

      {/* Link Customization Modal */}

      {selectedProduct && (
        <LinkCustomizationModal
          isOpen={showLinkModal}
          onClose={() => {
            setShowLinkModal(false);
            setSelectedProduct(null);
          }}
          product={selectedProduct}
          onLinkCreated={handleLinkCreated}
        />
      )}

    </div>

  );

}

