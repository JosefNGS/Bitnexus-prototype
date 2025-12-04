import { useEffect, useState } from "react";

import { TrendingUp, DollarSign, HelpCircle, Wallet, ShoppingCart, Link as LinkIcon, Eye, MousePointer, Share2, Heart, MessageCircle, Users } from "lucide-react";

import SystemHelpModal from "../components/SystemHelpModal";
import { useDashboard } from "@/react-app/hooks/useDashboard";
import { dashboardService } from "@/react-app/services/dashboard";
import { LoadingSpinner } from "@/react-app/components/LoadingSpinner";
import { SkeletonMetricCard } from "@/react-app/components/SkeletonLoader";
import type { DashboardData } from "@/react-app/types";



export default function DashboardPage() {
  const navigate = useNavigate();
  const { data, loading, error, refetch } = useDashboard();
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showHelpBot, setShowHelpBot] = useState(false);

  // Handle errors
  if (error) {
    return (
      <div className="p-4 pb-24 flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-red-400 mb-4">{error}</p>
          <button
            onClick={refetch}
            className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-xl"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  // Show loading state
  if (loading || !data) {
    return (
      <div className="p-4 pb-24 space-y-6">
        <div className="text-center py-6">
          <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Fortuna Command
          </h1>
          <p className="text-gray-400">Your Financial Headquarters</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <SkeletonMetricCard />
          <SkeletonMetricCard />
          <SkeletonMetricCard />
          <SkeletonMetricCard />
        </div>
      </div>
    );
  }



  return (

    <div className="p-4 pb-24 space-y-6">

      {/* Header */}

      <div className="text-center py-6">

        <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">

          Fortuna Command

        </h1>

        <p className="text-gray-400">Your Financial Headquarters</p>

      </div>



      {/* NXC Balance Hero */}
      <div className="bg-gradient-to-br from-purple-900/40 to-purple-900/20 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/30 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-purple-400 mb-2">NXC Balance</h2>
            <div className="text-4xl font-bold text-white mb-1">
              {data ? formatCurrency(data.nxcBalance, 'NXC') : '0 NXC'}
            </div>
            <div className="flex items-center gap-4 text-sm">
              <button
                onClick={() => {
                  // TODO: Navigate to top-up page
                  console.log('Top Up NXC');
                }}
                className="text-cyan-400 hover:text-cyan-300"
              >
                Top Up
              </button>
              <button
                onClick={() => {
                  // TODO: Navigate to withdraw page
                  console.log('Withdraw NXC');
                }}
                className="text-cyan-400 hover:text-cyan-300"
              >
                Withdraw
              </button>
            </div>
          </div>
          <Wallet className="w-12 h-12 text-purple-400" />
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gray-800/50 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-cyan-400 mb-1">
            {data ? `${data.dailyROI.toFixed(2)}%` : '0%'}
          </div>
          <div className="text-gray-400 text-sm">Daily ROI</div>
        </div>
        <div className="bg-gray-800/50 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-green-400 mb-1">
            {data ? formatCurrency(data.totalEarnings) : '$0'}
          </div>
          <div className="text-gray-400 text-sm">Total Earnings</div>
        </div>
        <div className="bg-gray-800/50 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-purple-400 mb-1">
            {data ? data.activeOffers : 0}
          </div>
          <div className="text-gray-400 text-sm">Active Offers</div>
        </div>
        <div className="bg-gray-800/50 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-yellow-400 mb-1">
            {data ? data.totalClicks.toLocaleString() : '0'}
          </div>
          <div className="text-gray-400 text-sm">Total Clicks</div>
        </div>
      </div>

      {/* Sales & Product Performance */}
      <div className="bg-gradient-to-br from-purple-900/40 to-purple-900/20 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/30 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-purple-400 flex items-center gap-2">
            <ShoppingCart className="w-6 h-6" />
            Product Sales Performance
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-gray-800/50 rounded-xl p-4">
            <div className="text-gray-400 text-xs mb-1">Total Sales</div>
            <div className="text-white font-bold text-2xl">{data?.totalConversions || 0}</div>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-4">
            <div className="text-gray-400 text-xs mb-1">Revenue</div>
            <div className="text-green-400 font-bold text-2xl">{data ? formatCurrency(data.totalEarnings) : '$0'}</div>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-4">
            <div className="text-gray-400 text-xs mb-1">Conversion Rate</div>
            <div className="text-cyan-400 font-bold text-2xl">
              {data && data.totalClicks > 0 
                ? ((data.totalConversions / data.totalClicks) * 100).toFixed(1) 
                : '0'}%
            </div>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-4">
            <div className="text-gray-400 text-xs mb-1">Top Product</div>

            <div className="text-yellow-400 font-semibold text-sm truncate">
              {data?.bestPerformingOffers?.[0]?.name || "N/A"}
            </div>

          </div>

        </div>

      </div>



      {/* Affiliate Links Performance */}

      <div className="bg-gradient-to-br from-cyan-900/40 to-cyan-900/20 backdrop-blur-xl rounded-2xl p-6 border border-cyan-500/30 shadow-xl">

        <div className="flex items-center justify-between mb-4">

          <h2 className="text-lg font-bold text-cyan-400 flex items-center gap-2">

            <LinkIcon className="w-6 h-6" />

            Affiliate Links Performance

          </h2>

        </div>



        <div className="grid grid-cols-3 gap-3">

          <div className="bg-gray-800/50 rounded-xl p-4 text-center">

            <Eye className="w-5 h-5 text-cyan-400 mx-auto mb-2" />

            <div className="text-white font-bold text-xl">{data?.totalClicks?.toLocaleString() || 0}</div>

            <div className="text-gray-400 text-xs mt-1">Total Clicks</div>

          </div>

          <div className="bg-gray-800/50 rounded-xl p-4 text-center">

            <MousePointer className="w-5 h-5 text-green-400 mx-auto mb-2" />

            <div className="text-white font-bold text-xl">{data?.totalConversions || 0}</div>

            <div className="text-gray-400 text-xs mt-1">Conversions</div>

          </div>

          <div className="bg-gray-800/50 rounded-xl p-4 text-center">

            <LinkIcon className="w-5 h-5 text-purple-400 mx-auto mb-2" />

            <div className="text-white font-bold text-xl">{data?.activeOffers || 0}</div>

            <div className="text-gray-400 text-xs mt-1">Active Links</div>

          </div>

        </div>

      </div>



      {/* Social Media Metrics */}

      <div className="bg-gradient-to-br from-pink-900/40 to-pink-900/20 backdrop-blur-xl rounded-2xl p-6 border border-pink-500/30 shadow-xl">

        <div className="flex items-center justify-between mb-4">

          <h2 className="text-lg font-bold text-pink-400 flex items-center gap-2">

            <Share2 className="w-6 h-6" />

            Social Media Performance

          </h2>

        </div>



        <div className="grid grid-cols-2 gap-3">

          <div className="bg-gray-800/50 rounded-xl p-4 text-center">

            <Users className="w-5 h-5 text-blue-400 mx-auto mb-2" />

            <div className="text-white font-bold text-xl">{data?.socialFollowers?.toLocaleString() || 0}</div>

            <div className="text-gray-400 text-xs mt-1">Total Followers</div>

          </div>

          <div className="bg-gray-800/50 rounded-xl p-4 text-center">

            <TrendingUp className="w-5 h-5 text-green-400 mx-auto mb-2" />

            <div className="text-white font-bold text-xl">{data?.socialEngagement || 0}%</div>

            <div className="text-gray-400 text-xs mt-1">Engagement Rate</div>

          </div>

          <div className="bg-gray-800/50 rounded-xl p-4 text-center">

            <MessageCircle className="w-5 h-5 text-cyan-400 mx-auto mb-2" />

            <div className="text-white font-bold text-xl">{data?.socialPosts || 0}</div>

            <div className="text-gray-400 text-xs mt-1">Total Posts</div>

          </div>

          <div className="bg-gray-800/50 rounded-xl p-4 text-center">

            <Heart className="w-5 h-5 text-pink-400 mx-auto mb-2" />

            <div className="text-white font-bold text-xl">{data?.socialAvgLikes || 0}</div>

            <div className="text-gray-400 text-xs mt-1">Avg Likes/Post</div>

          </div>

        </div>

      </div>



      {/* NXC Balance Widget */}

      <div className="relative overflow-hidden bg-gradient-to-br from-yellow-600/30 via-yellow-500/20 to-yellow-600/30 backdrop-blur-xl rounded-3xl p-8 border-2 border-yellow-500/40 shadow-2xl shadow-yellow-500/20">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(251,191,36,0.1),transparent)]"></div>

        <div className="relative z-10">

          <div className="flex items-center justify-between mb-2">

            <span className="text-yellow-200 text-sm font-medium">NXC Balance</span>

            <Wallet className="w-5 h-5 text-yellow-400" />

          </div>

          <div className="text-5xl font-bold text-white mb-4">

            NXC {data?.nxcBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) || '0.00'}

          </div>

          <div className="text-yellow-200 text-sm mb-4">Required for all API usage</div>

          <button
            onClick={() => {
              // TODO: Navigate to top-up page or open modal
              navigate(ROUTES.PROFILE);
            }}
            className="w-full bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white font-semibold py-3 rounded-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
          >
            Top Up Credits
          </button>

        </div>

      </div>



      {/* Bot Performance Panel */}

      <div className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-green-500/20 shadow-xl">

        <div className="flex items-center justify-between mb-4">

          <h2 className="text-lg font-bold text-green-400">Affiliate Bot Performance</h2>

          <TrendingUp className="w-6 h-6 text-green-400" />

        </div>



        <div className="bg-gray-800/50 rounded-xl p-6 mb-4">

          <div className="text-center mb-4">

            <div className="text-gray-400 text-sm mb-2">Daily ROI Target</div>

            <div className="text-5xl font-bold text-green-400">~{data?.dailyROI.toFixed(2)}%</div>

          </div>

          

          <div className="relative w-full h-4 bg-gray-700/50 rounded-full overflow-hidden">

            <div 

              className="absolute left-0 top-0 h-full bg-gradient-to-r from-green-500 to-green-400 rounded-full transition-all duration-1000"

              style={{ width: `${((data?.dailyRoi || 0) / (data?.targetRoi || 1)) * 100}%` }}

            ></div>

          </div>

          

          <div className="flex justify-between text-sm mt-2">

            <span className="text-gray-500">Target: {data?.targetROI}%</span>

            <span className="text-green-400">Current: {data?.dailyROI.toFixed(2)}%</span>

          </div>

        </div>



        <div className="text-center text-gray-400 text-sm">

          Your bots are performing above network average

        </div>

      </div>



      {/* Lead Tracking */}

      <div className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-cyan-500/20 shadow-xl">

        <div className="flex items-center justify-between mb-4">

          <h2 className="text-lg font-bold text-cyan-400">Lead Tracking</h2>

          <span className="px-3 py-1 bg-yellow-500/20 rounded-full text-yellow-400 text-sm font-semibold">

            Status

          </span>

        </div>



        <div className="space-y-3">

          <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/30">

            <div className="flex items-center justify-between mb-2">

              <span className="text-white font-medium">Recent Contact</span>

              <span className="px-2 py-1 bg-yellow-500/20 rounded text-yellow-400 text-xs font-semibold">

                Status

              </span>

            </div>

            <div className="text-gray-400 text-sm">
              {data?.recentContacts?.[0]?.name || 'No recent contacts'} · {data?.recentContacts?.[0]?.lastContact || 'N/A'}
            </div>

          </div>



          <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/30">

            <div className="flex items-center justify-between mb-2">

              <span className="text-white font-medium">{data?.recentContacts?.[1]?.name || 'No contact'}</span>

              <span className="px-2 py-1 bg-yellow-500/20 rounded text-yellow-400 text-xs font-semibold">

                Status

              </span>

            </div>

            <div className="text-gray-400 text-sm">Latest: {data?.recentContacts?.[1]?.email || 'N/A'}</div>

          </div>



          <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/30">

            <div className="flex items-center justify-between mb-2">

              <span className="text-white font-medium">{data?.recentContacts?.[2]?.name || 'No contact'}</span>

              <span className="px-2 py-1 bg-yellow-500/20 rounded text-yellow-400 text-xs font-semibold">

                Status

              </span>

            </div>

            <div className="text-gray-400 text-sm">Latest: {data?.recentContacts?.[2]?.lastContact || 'N/A'}</div>

          </div>

        </div>

      </div>



      {/* Help Bot CTA */}

      <button
        onClick={() => {
          // TODO: Launch help bot or navigate to help
          setShowHelpBot(true);
        }}
        className="w-full bg-gradient-to-r from-cyan-600/20 to-cyan-600/5 border border-cyan-500/30 hover:border-cyan-500/50 text-cyan-400 font-semibold py-4 rounded-xl transition-all flex items-center justify-center gap-2"
      >
        <Sparkles className="w-5 h-5" />
        <span>Launch Help Bot</span>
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

