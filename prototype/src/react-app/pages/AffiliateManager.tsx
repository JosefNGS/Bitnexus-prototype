import { Link, Copy, QrCode, Settings, HelpCircle, Plus, X } from "lucide-react";

import { useState } from "react";
import { useNavigate } from "react-router";

import SystemHelpModal from "../components/SystemHelpModal";
import { useAffiliateLinks } from "@/react-app/hooks/useAffiliateLinks";
import { affiliateService } from "@/react-app/services/affiliate";
import { LoadingSpinner } from "@/react-app/components/LoadingSpinner";
import { SkeletonCard } from "@/react-app/components/SkeletonLoader";
import { copyToClipboard, formatCurrency, calculateConversionRate, calculateEPC } from "@/react-app/utils";
import { SUCCESS_MESSAGES } from "@/react-app/constants";
import type { AffiliateLink } from "@/react-app/types";

export default function AffiliateManagerPage() {
  const navigate = useNavigate();
  const { links, loading, error, refetch } = useAffiliateLinks();
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [selectedLink, setSelectedLink] = useState<string | null>(null);
  const [showQRCode, setShowQRCode] = useState(false);
  const [qrCodeUrl, setQrCodeUrl] = useState<string | null>(null);

  // Calculate totals
  const totals = links.reduce(
    (acc, link) => ({
      clicks: acc.clicks + link.stats.clicks,
      conversions: acc.conversions + link.stats.conversions,
      earned: acc.earned + link.stats.commission,
    }),
    { clicks: 0, conversions: 0, earned: 0 }
  );

  const handleCopyLink = async (link: AffiliateLink) => {
    const success = await copyToClipboard(link.url);
    if (success) {
      // TODO: Show toast notification
      console.log(SUCCESS_MESSAGES.LINK_COPIED);
    }
  };

  const handleViewQRCode = async (linkId: string) => {
    try {
      const qrUrl = await affiliateService.getQRCode(linkId);
      setQrCodeUrl(qrUrl);
      setSelectedLink(linkId);
      setShowQRCode(true);
    } catch (error) {
      console.error('Failed to load QR code:', error);
    }
  };

  const handleCreateLink = () => {
    navigate('/marketplace'); // Navigate to marketplace to select product
  };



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

  return (
    <div className="p-4 pb-24 lg:pb-8 space-y-6">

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

        {loading ? (
          <div className="grid grid-cols-3 gap-3">
            <SkeletonMetricCard />
            <SkeletonMetricCard />
            <SkeletonMetricCard />
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-gray-800/50 rounded-lg p-3 text-center">
              <div className="text-xl font-bold text-cyan-400">{totals.clicks.toLocaleString()}</div>
              <div className="text-gray-400 text-xs">Total Clicks</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3 text-center">
              <div className="text-xl font-bold text-green-400">{totals.conversions}</div>
              <div className="text-gray-400 text-xs">Conversions</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3 text-center">
              <div className="text-xl font-bold text-yellow-400">{formatCurrency(totals.earned)}</div>
              <div className="text-gray-400 text-xs">Total Earned</div>
            </div>
          </div>
        )}
      </div>



      {/* Create New Link Button */}
      <button
        onClick={handleCreateLink}
        className="w-full bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white font-semibold py-4 rounded-xl transition-all flex items-center justify-center gap-2"
      >
        <Plus className="w-5 h-5" />
        <span>Create New Affiliate Link</span>
      </button>

      {/* Active Campaigns */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">Active Campaigns</h2>
          {links.length > 0 && (
            <span className="text-gray-400 text-sm">{links.length} links</span>
          )}
        </div>

        {loading ? (
          <div className="space-y-4">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : links.length === 0 ? (
          <div className="bg-bg-card rounded-2xl p-8 text-center border border-purple-500/20">
            <Link className="w-12 h-12 text-gray-500 mx-auto mb-4" />
            <p className="text-gray-400 mb-4">No affiliate links yet</p>
            <button
              onClick={handleCreateLink}
              className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-2 rounded-xl"
            >
              Create Your First Link
            </button>
          </div>
        ) : (
          links.map((link) => (

            <div
              key={link.id}
              className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-5 border border-cyan-500/20 shadow-xl"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-white font-bold mb-1">{link.productName}</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                    <Link className="w-4 h-4" />
                    <span className="truncate">{link.shortUrl || link.url}</span>
                  </div>
                  {link.status === 'paused' && (
                    <span className="inline-block px-2 py-1 bg-yellow-500/20 text-yellow-400 text-xs rounded">
                      Paused
                    </span>
                  )}
                  {link.status === 'archived' && (
                    <span className="inline-block px-2 py-1 bg-gray-500/20 text-gray-400 text-xs rounded">
                      Archived
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="bg-gray-800/50 rounded-lg p-3 text-center">
                  <div className="text-lg font-bold text-cyan-400">{link.stats.clicks.toLocaleString()}</div>
                  <div className="text-gray-400 text-xs">Clicks</div>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-3 text-center">
                  <div className="text-lg font-bold text-purple-400">{link.stats.conversions}</div>
                  <div className="text-gray-400 text-xs">Conv ({calculateConversionRate(link.stats.clicks, link.stats.conversions).toFixed(1)}%)</div>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-3 text-center">
                  <div className="text-lg font-bold text-green-400">{formatCurrency(link.stats.commission)}</div>
                  <div className="text-gray-400 text-xs">Earned</div>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleCopyLink(link)}
                  className="flex-1 bg-gray-800/50 hover:bg-gray-800 border border-cyan-500/30 text-cyan-400 font-medium py-2 rounded-lg transition-all flex items-center justify-center gap-2 text-sm"
                >
                  <Copy className="w-4 h-4" />
                  Copy
                </button>
                <button
                  onClick={() => handleViewQRCode(link.id)}
                  className="flex-1 bg-gray-800/50 hover:bg-gray-800 border border-cyan-500/30 text-cyan-400 font-medium py-2 rounded-lg transition-all flex items-center justify-center gap-2 text-sm"
                >
                  <QrCode className="w-4 h-4" />
                  QR Code
                </button>
                <button
                  onClick={() => {
                    // TODO: Navigate to edit link page or open edit modal
                    console.log('Edit link:', link.id);
                  }}
                  className="flex-1 bg-gray-800/50 hover:bg-gray-800 border border-cyan-500/30 text-cyan-400 font-medium py-2 rounded-lg transition-all flex items-center justify-center gap-2 text-sm"
                >
                  <Settings className="w-4 h-4" />
                  Edit
                </button>
              </div>
            </div>
          ))
        )}

      </div>



      {/* Help Button */}

      <button 

        onClick={() => setShowHelpModal(true)}

        className="w-full bg-gray-800/50 hover:bg-gray-800 border border-cyan-500/30 text-cyan-400 font-medium py-3 rounded-xl transition-all flex items-center justify-center gap-2"

      >

        <HelpCircle className="w-5 h-5" />

        <span>How-To Guide</span>

      </button>



      {/* QR Code Modal */}
      {showQRCode && qrCodeUrl && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-bg-card rounded-2xl p-6 max-w-md w-full border border-purple-500/20">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">QR Code</h3>
              <button
                onClick={() => {
                  setShowQRCode(false);
                  setQrCodeUrl(null);
                  setSelectedLink(null);
                }}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex justify-center mb-4">
              <img src={qrCodeUrl} alt="QR Code" className="w-64 h-64" />
            </div>
            <button
              onClick={() => {
                // TODO: Download QR code
                console.log('Download QR code');
              }}
              className="w-full bg-purple-500 hover:bg-purple-600 text-white font-semibold py-3 rounded-xl transition-all"
            >
              Download QR Code
            </button>
          </div>
        </div>
      )}

      {/* System Help Modal */}
      <SystemHelpModal 
        isOpen={showHelpModal}
        onClose={() => setShowHelpModal(false)}
      />
    </div>
  );
}

