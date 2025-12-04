import { Link, Copy, QrCode, Settings, HelpCircle, Plus, Shield, Search, Filter, Pause, Play, Archive, Trash2 } from "lucide-react";

import { useState, useMemo } from "react";
import { useNavigate } from "react-router";

import SystemHelpModal from "../components/SystemHelpModal";
import BaseLinkManagement from "../components/BaseLinkManagement";
import QRCodeModal from "../components/QRCodeModal";
import EditLinkModal from "../components/EditLinkModal";
import { useAffiliateLinks } from "@/react-app/hooks/useAffiliateLinks";
import { useProducts } from "@/react-app/hooks/useProducts";
import { affiliateService } from "@/react-app/services/affiliate";
import { usePermissions } from "@/react-app/hooks/usePermissions";
import { LoadingSpinner } from "@/react-app/components/LoadingSpinner";
import { SkeletonCard } from "@/react-app/components/SkeletonLoader";
import { copyToClipboard, formatCurrency, calculateConversionRate, calculateEPC } from "@/react-app/utils";
import { SUCCESS_MESSAGES } from "@/react-app/constants";
import type { AffiliateLink } from "@/react-app/types";

export default function AffiliateManagerPage() {
  const navigate = useNavigate();
  const { links, loading, error, refetch } = useAffiliateLinks();
  const { products } = useProducts();
  const { isSuperAdmin, isTeamLeader } = usePermissions();
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [selectedLink, setSelectedLink] = useState<AffiliateLink | null>(null);
  const [editingLink, setEditingLink] = useState<AffiliateLink | null>(null);
  const [showQRCode, setShowQRCode] = useState(false);
  const [showBaseLinkManagement, setShowBaseLinkManagement] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'paused' | 'archived'>('all');
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const canManageBaseLinks = isSuperAdmin || isTeamLeader;

  // Filter and search links
  const filteredLinks = useMemo(() => {
    return links.filter(link => {
      const matchesSearch = !searchQuery || 
        link.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        link.notes?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        link.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesStatus = statusFilter === 'all' || link.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });
  }, [links, searchQuery, statusFilter]);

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

  const handleViewQRCode = (link: AffiliateLink) => {
    setSelectedLink(link);
    setShowQRCode(true);
  };

  const handleEdit = (link: AffiliateLink) => {
    setEditingLink(link);
  };

  const handlePause = async (link: AffiliateLink) => {
    try {
      setActionLoading(link.id);
      await affiliateService.pauseLink(link.id);
      await refetch();
    } catch (error) {
      console.error('Failed to pause link:', error);
    } finally {
      setActionLoading(null);
    }
  };

  const handleResume = async (link: AffiliateLink) => {
    try {
      setActionLoading(link.id);
      await affiliateService.resumeLink(link.id);
      await refetch();
    } catch (error) {
      console.error('Failed to resume link:', error);
    } finally {
      setActionLoading(null);
    }
  };

  const handleArchive = async (link: AffiliateLink) => {
    if (!confirm('Are you sure you want to archive this link? It will be moved to archived links.')) {
      return;
    }
    try {
      setActionLoading(link.id);
      await affiliateService.archiveLink(link.id);
      await refetch();
    } catch (error) {
      console.error('Failed to archive link:', error);
    } finally {
      setActionLoading(null);
    }
  };

  const handleDelete = async (link: AffiliateLink) => {
    if (!confirm('Are you sure you want to delete this link? This action cannot be undone and all tracking data will be lost.')) {
      return;
    }
    try {
      setActionLoading(link.id);
      await affiliateService.deleteLink(link.id);
      await refetch();
    } catch (error) {
      console.error('Failed to delete link:', error);
    } finally {
      setActionLoading(null);
    }
  };

  const handleLinkUpdated = async (updatedLink: AffiliateLink) => {
    await refetch();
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

      {/* Search and Filter */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search links by product name, notes, or tags..."
            className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                statusFilter === 'all'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-800/50 text-gray-300 hover:bg-gray-800'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setStatusFilter('active')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                statusFilter === 'active'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-800/50 text-gray-300 hover:bg-gray-800'
              }`}
            >
              Active
            </button>
            <button
              onClick={() => setStatusFilter('paused')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                statusFilter === 'paused'
                  ? 'bg-yellow-600 text-white'
                  : 'bg-gray-800/50 text-gray-300 hover:bg-gray-800'
              }`}
            >
              Paused
            </button>
            <button
              onClick={() => setStatusFilter('archived')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                statusFilter === 'archived'
                  ? 'bg-gray-600 text-white'
                  : 'bg-gray-800/50 text-gray-300 hover:bg-gray-800'
              }`}
            >
              Archived
            </button>
          </div>
        </div>
      </div>

      {/* Links List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">
            {statusFilter === 'all' ? 'All Links' : statusFilter.charAt(0).toUpperCase() + statusFilter.slice(1) + ' Links'}
          </h2>
          {filteredLinks.length > 0 && (
            <span className="text-gray-400 text-sm">{filteredLinks.length} {filteredLinks.length === 1 ? 'link' : 'links'}</span>
          )}
        </div>

        {loading ? (
          <div className="space-y-4">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : filteredLinks.length === 0 ? (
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
          filteredLinks.map((link) => (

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

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => handleCopyLink(link)}
                  className="flex-1 min-w-[80px] bg-gray-800/50 hover:bg-gray-800 border border-cyan-500/30 text-cyan-400 font-medium py-2 rounded-lg transition-all flex items-center justify-center gap-2 text-sm"
                >
                  <Copy className="w-4 h-4" />
                  Copy
                </button>
                <button
                  onClick={() => handleViewQRCode(link)}
                  className="flex-1 min-w-[80px] bg-gray-800/50 hover:bg-gray-800 border border-cyan-500/30 text-cyan-400 font-medium py-2 rounded-lg transition-all flex items-center justify-center gap-2 text-sm"
                >
                  <QrCode className="w-4 h-4" />
                  QR
                </button>
                <button
                  onClick={() => handleEdit(link)}
                  className="flex-1 min-w-[80px] bg-gray-800/50 hover:bg-gray-800 border border-cyan-500/30 text-cyan-400 font-medium py-2 rounded-lg transition-all flex items-center justify-center gap-2 text-sm"
                >
                  <Settings className="w-4 h-4" />
                  Edit
                </button>
                {link.status === 'active' ? (
                  <button
                    onClick={() => handlePause(link)}
                    disabled={actionLoading === link.id}
                    className="flex-1 min-w-[80px] bg-yellow-500/20 hover:bg-yellow-500/30 border border-yellow-500/30 text-yellow-400 font-medium py-2 rounded-lg transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-50"
                    title="Pause link"
                  >
                    {actionLoading === link.id ? (
                      <LoadingSpinner size="sm" />
                    ) : (
                      <Pause className="w-4 h-4" />
                    )}
                    Pause
                  </button>
                ) : link.status === 'paused' ? (
                  <button
                    onClick={() => handleResume(link)}
                    disabled={actionLoading === link.id}
                    className="flex-1 min-w-[80px] bg-green-500/20 hover:bg-green-500/30 border border-green-500/30 text-green-400 font-medium py-2 rounded-lg transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-50"
                    title="Resume link"
                  >
                    {actionLoading === link.id ? (
                      <LoadingSpinner size="sm" />
                    ) : (
                      <Play className="w-4 h-4" />
                    )}
                    Resume
                  </button>
                ) : null}
                {link.status !== 'archived' && (
                  <button
                    onClick={() => handleArchive(link)}
                    disabled={actionLoading === link.id}
                    className="flex-1 min-w-[80px] bg-gray-500/20 hover:bg-gray-500/30 border border-gray-500/30 text-gray-400 font-medium py-2 rounded-lg transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-50"
                    title="Archive link"
                  >
                    {actionLoading === link.id ? (
                      <LoadingSpinner size="sm" />
                    ) : (
                      <Archive className="w-4 h-4" />
                    )}
                    Archive
                  </button>
                )}
                <button
                  onClick={() => handleDelete(link)}
                  disabled={actionLoading === link.id}
                  className="flex-1 min-w-[80px] bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 text-red-400 font-medium py-2 rounded-lg transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-50"
                  title="Delete link"
                >
                  {actionLoading === link.id ? (
                    <LoadingSpinner size="sm" />
                  ) : (
                    <Trash2 className="w-4 h-4" />
                  )}
                  Delete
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
      {showQRCode && selectedLink && (
        <QRCodeModal
          isOpen={showQRCode}
          onClose={() => {
            setShowQRCode(false);
            setSelectedLink(null);
          }}
          link={selectedLink}
        />
      )}

      {/* Edit Link Modal */}
      {editingLink && (
        <EditLinkModal
          isOpen={!!editingLink}
          onClose={() => setEditingLink(null)}
          link={editingLink}
          onUpdated={handleLinkUpdated}
        />
      )}

      {/* Base Link Management Section (Super Admin/Team Leader only) */}
      {canManageBaseLinks && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-purple-400" />
              <h2 className="text-lg font-bold text-white">Base Link Management</h2>
            </div>
            {!showBaseLinkManagement && (
              <button
                onClick={() => setShowBaseLinkManagement(true)}
                className="px-4 py-2 bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 text-purple-400 font-medium rounded-lg transition-all text-sm"
              >
                Manage Base Links
              </button>
            )}
          </div>

          {showBaseLinkManagement && (
            <div className="space-y-4">
              {!selectedProductId ? (
                <div className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/20">
                  <h3 className="text-lg font-bold text-white mb-4">Select Product</h3>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {products.length === 0 ? (
                      <p className="text-gray-400 text-sm">No products available</p>
                    ) : (
                      products.map((product) => (
                        <button
                          key={product.id}
                          onClick={() => setSelectedProductId(product.id)}
                          className="w-full text-left p-3 bg-gray-800/50 hover:bg-gray-800 border border-gray-700/30 rounded-lg transition-all"
                        >
                          <div className="font-medium text-white">{product.name}</div>
                          <div className="text-sm text-gray-400">{product.category}</div>
                        </button>
                      ))
                    )}
                  </div>
                  <button
                    onClick={() => setShowBaseLinkManagement(false)}
                    className="mt-4 w-full px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white font-medium rounded-lg transition-all"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => setSelectedProductId(null)}
                      className="text-cyan-400 hover:text-cyan-300 text-sm flex items-center gap-1"
                    >
                      <X className="w-4 h-4" />
                      Back to Product Selection
                    </button>
                    <button
                      onClick={() => {
                        setShowBaseLinkManagement(false);
                        setSelectedProductId(null);
                      }}
                      className="text-gray-400 hover:text-white text-sm"
                    >
                      Close
                    </button>
                  </div>
                  <BaseLinkManagement
                    productId={selectedProductId}
                    onClose={() => {
                      setShowBaseLinkManagement(false);
                      setSelectedProductId(null);
                    }}
                  />
                </div>
              )}
            </div>
          )}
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

