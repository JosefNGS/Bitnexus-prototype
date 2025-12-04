import { useState, useEffect } from "react";
import { 
  Link, 
  Plus, 
  Edit, 
  Trash2, 
  RotateCw, 
  Copy, 
  X, 
  Check,
  AlertCircle,
  RefreshCw
} from "lucide-react";
import { baseAffiliateLinkService } from "@/react-app/services/affiliate";
import { productsService } from "@/react-app/services/products";
import { usePermissions } from "@/react-app/hooks/usePermissions";
import { LoadingSpinner } from "@/react-app/components/LoadingSpinner";
import { copyToClipboard } from "@/react-app/utils";
import type { BaseAffiliateLink, Product } from "@/react-app/types";

interface BaseLinkManagementProps {
  productId: string;
  onClose?: () => void;
}

export default function BaseLinkManagement({ productId, onClose }: BaseLinkManagementProps) {
  const { isSuperAdmin, isTeamLeader } = usePermissions();
  const [baseLinks, setBaseLinks] = useState<BaseAffiliateLink[]>([]);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingLink, setEditingLink] = useState<BaseAffiliateLink | null>(null);
  const [rotatingLink, setRotatingLink] = useState<string | null>(null);
  const [deletingLink, setDeletingLink] = useState<string | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    inviteCode: '',
    rotationEnabled: true,
    maxUses: 100,
    rotationThreshold: 80,
  });

  // Check permissions
  const canManage = isSuperAdmin || isTeamLeader;

  useEffect(() => {
    if (!canManage) {
      setError('You do not have permission to manage base links.');
      setLoading(false);
      return;
    }

    loadData();
  }, [productId, canManage]);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [linksData, productData] = await Promise.all([
        baseAffiliateLinkService.getBaseLinks(productId),
        productsService.getById(productId),
      ]);
      setBaseLinks(linksData);
      setProduct(productData);
    } catch (err: any) {
      setError(err.message || 'Failed to load base links');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async () => {
    try {
      setError(null);
      const newLink = await baseAffiliateLinkService.createBaseLink(productId, {
        inviteCode: formData.inviteCode || undefined,
        rotationEnabled: formData.rotationEnabled,
        maxUses: formData.maxUses || undefined,
        rotationThreshold: formData.rotationThreshold || undefined,
      });
      setBaseLinks([...baseLinks, newLink]);
      setShowCreateForm(false);
      setFormData({
        inviteCode: '',
        rotationEnabled: true,
        maxUses: 100,
        rotationThreshold: 80,
      });
    } catch (err: any) {
      setError(err.message || 'Failed to create base link');
    }
  };

  const handleUpdate = async (linkId: string, updates: Partial<BaseAffiliateLink>) => {
    try {
      setError(null);
      const updated = await baseAffiliateLinkService.updateBaseLink(linkId, updates);
      setBaseLinks(baseLinks.map(link => link.id === linkId ? updated : link));
      setEditingLink(null);
    } catch (err: any) {
      setError(err.message || 'Failed to update base link');
    }
  };

  const handleDelete = async (linkId: string) => {
    if (!confirm('Are you sure you want to delete this base link? This action cannot be undone.')) {
      return;
    }

    try {
      setDeletingLink(linkId);
      setError(null);
      await baseAffiliateLinkService.deleteBaseLink(linkId);
      setBaseLinks(baseLinks.filter(link => link.id !== linkId));
    } catch (err: any) {
      setError(err.message || 'Failed to delete base link');
    } finally {
      setDeletingLink(null);
    }
  };

  const handleRotate = async (linkId: string) => {
    try {
      setRotatingLink(linkId);
      setError(null);
      const result = await baseAffiliateLinkService.rotateBaseLink(linkId);
      await loadData(); // Reload to get updated links
      alert(`Rotation complete! ${result.userLinksUpdated} user links were updated.`);
    } catch (err: any) {
      setError(err.message || 'Failed to rotate base link');
    } finally {
      setRotatingLink(null);
    }
  };

  const handleCopyLink = async (url: string) => {
    await copyToClipboard(url);
  };

  const getUsagePercentage = (link: BaseAffiliateLink) => {
    if (!link.maxUses) return 0;
    return Math.min(100, (link.currentUses / link.maxUses) * 100);
  };

  const getStatusColor = (status: BaseAffiliateLink['status']) => {
    switch (status) {
      case 'active':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'depleted':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'archived':
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  if (!canManage) {
    return (
      <div className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-red-500/20">
        <div className="flex items-center gap-2 text-red-400">
          <AlertCircle className="w-5 h-5" />
          <p>You do not have permission to manage base links.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/20">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-white mb-1">Base Affiliate Links</h2>
          <p className="text-gray-400 text-sm">
            {product?.name || 'Product'} - Manage system-level base links
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={loadData}
            className="p-2 bg-gray-800/50 hover:bg-gray-800 border border-cyan-500/30 text-cyan-400 rounded-lg transition-all"
            title="Refresh"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          {onClose && (
            <button
              onClick={onClose}
              className="p-2 bg-gray-800/50 hover:bg-gray-800 border border-gray-500/30 text-gray-400 rounded-lg transition-all"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-8">
          <LoadingSpinner />
        </div>
      ) : (
        <>
          {/* Create Button */}
          {!showCreateForm && (
            <button
              onClick={() => setShowCreateForm(true)}
              className="w-full mb-4 bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <Plus className="w-5 h-5" />
              <span>Create New Base Link</span>
            </button>
          )}

          {/* Create Form */}
          {showCreateForm && (
            <div className="mb-6 p-4 bg-gray-800/50 rounded-xl border border-purple-500/30">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-white">Create Base Link</h3>
                <button
                  onClick={() => {
                    setShowCreateForm(false);
                    setFormData({
                      inviteCode: '',
                      rotationEnabled: true,
                      maxUses: 100,
                      rotationThreshold: 80,
                    });
                  }}
                  className="text-gray-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-4">
                {product?.affiliateLinkType === 'invite_code' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Invite Code (optional - will be auto-generated if empty)
                    </label>
                    <input
                      type="text"
                      value={formData.inviteCode}
                      onChange={(e) => setFormData({ ...formData, inviteCode: e.target.value })}
                      className="w-full px-4 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                      placeholder="GJFRTAJE"
                    />
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="rotationEnabled"
                    checked={formData.rotationEnabled}
                    onChange={(e) => setFormData({ ...formData, rotationEnabled: e.target.checked })}
                    className="w-4 h-4 text-purple-600 bg-gray-900 border-gray-700 rounded focus:ring-purple-500"
                  />
                  <label htmlFor="rotationEnabled" className="text-sm text-gray-300">
                    Enable Rotation
                  </label>
                </div>
                {formData.rotationEnabled && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Max Uses (leave empty for unlimited)
                      </label>
                      <input
                        type="number"
                        value={formData.maxUses}
                        onChange={(e) => setFormData({ ...formData, maxUses: parseInt(e.target.value) || 0 })}
                        className="w-full px-4 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                        placeholder="100"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Rotation Threshold (%)
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={formData.rotationThreshold}
                        onChange={(e) => setFormData({ ...formData, rotationThreshold: parseInt(e.target.value) || 80 })}
                        className="w-full px-4 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                        placeholder="80"
                      />
                    </div>
                  </>
                )}
                <button
                  onClick={handleCreate}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 rounded-lg transition-all"
                >
                  Create Base Link
                </button>
              </div>
            </div>
          )}

          {/* Base Links List */}
          {baseLinks.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <Link className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No base links yet. Create one to get started.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {baseLinks.map((link) => (
                <div
                  key={link.id}
                  className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/30"
                >
                  {editingLink?.id === link.id ? (
                    <EditForm
                      link={link}
                      onSave={(updates) => handleUpdate(link.id, updates)}
                      onCancel={() => setEditingLink(null)}
                    />
                  ) : (
                    <>
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className={`px-2 py-1 rounded text-xs font-medium border ${getStatusColor(link.status)}`}>
                              {link.status}
                            </span>
                            {link.rotationEnabled && (
                              <span className="px-2 py-1 bg-cyan-500/20 text-cyan-400 text-xs rounded border border-cyan-500/30">
                                Rotation Enabled
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-300 mb-1">
                            <Link className="w-4 h-4" />
                            <span className="truncate">{link.url}</span>
                            <button
                              onClick={() => handleCopyLink(link.url)}
                              className="p-1 hover:bg-gray-700 rounded"
                              title="Copy URL"
                            >
                              <Copy className="w-3 h-3" />
                            </button>
                          </div>
                          {link.inviteCode && (
                            <div className="text-sm text-cyan-400">
                              Invite Code: <code className="bg-gray-900/50 px-2 py-1 rounded">{link.inviteCode}</code>
                            </div>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => setEditingLink(link)}
                            className="p-2 bg-gray-700/50 hover:bg-gray-700 border border-gray-600/30 text-gray-300 rounded-lg transition-all"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          {link.rotationEnabled && (
                            <button
                              onClick={() => handleRotate(link.id)}
                              disabled={rotatingLink === link.id}
                              className="p-2 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/30 text-cyan-400 rounded-lg transition-all disabled:opacity-50"
                              title="Rotate"
                            >
                              {rotatingLink === link.id ? (
                                <LoadingSpinner size="sm" />
                              ) : (
                                <RotateCw className="w-4 h-4" />
                              )}
                            </button>
                          )}
                          <button
                            onClick={() => handleDelete(link.id)}
                            disabled={deletingLink === link.id}
                            className="p-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 text-red-400 rounded-lg transition-all disabled:opacity-50"
                            title="Delete"
                          >
                            {deletingLink === link.id ? (
                              <LoadingSpinner size="sm" />
                            ) : (
                              <Trash2 className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </div>

                      {/* Usage Tracking */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-400">Usage</span>
                          <span className="text-white font-medium">
                            {link.currentUses} {link.maxUses ? `/ ${link.maxUses}` : ''}
                          </span>
                        </div>
                        {link.maxUses && (
                          <div className="w-full bg-gray-900/50 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full transition-all ${
                                getUsagePercentage(link) >= (link.rotationThreshold || 80)
                                  ? 'bg-yellow-500'
                                  : getUsagePercentage(link) >= 100
                                  ? 'bg-red-500'
                                  : 'bg-green-500'
                              }`}
                              style={{ width: `${getUsagePercentage(link)}%` }}
                            />
                          </div>
                        )}
                        {link.rotationThreshold && link.maxUses && (
                          <div className="text-xs text-gray-500">
                            Rotation threshold: {link.rotationThreshold}% ({Math.floor((link.maxUses * link.rotationThreshold) / 100)} uses)
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

// Edit Form Component
function EditForm({
  link,
  onSave,
  onCancel,
}: {
  link: BaseAffiliateLink;
  onSave: (updates: Partial<BaseAffiliateLink>) => void;
  onCancel: () => void;
}) {
  const [formData, setFormData] = useState({
    inviteCode: link.inviteCode || '',
    rotationEnabled: link.rotationEnabled,
    maxUses: link.maxUses || 100,
    rotationThreshold: link.rotationThreshold || 80,
    status: link.status,
  });

  const handleSubmit = () => {
    onSave({
      inviteCode: formData.inviteCode || undefined,
      rotationEnabled: formData.rotationEnabled,
      maxUses: formData.maxUses || undefined,
      rotationThreshold: formData.rotationThreshold || undefined,
      status: formData.status,
    });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Invite Code</label>
        <input
          type="text"
          value={formData.inviteCode}
          onChange={(e) => setFormData({ ...formData, inviteCode: e.target.value })}
          className="w-full px-4 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
        />
      </div>
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="edit-rotationEnabled"
          checked={formData.rotationEnabled}
          onChange={(e) => setFormData({ ...formData, rotationEnabled: e.target.checked })}
          className="w-4 h-4 text-purple-600 bg-gray-900 border-gray-700 rounded focus:ring-purple-500"
        />
        <label htmlFor="edit-rotationEnabled" className="text-sm text-gray-300">
          Enable Rotation
        </label>
      </div>
      {formData.rotationEnabled && (
        <>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Max Uses</label>
            <input
              type="number"
              value={formData.maxUses}
              onChange={(e) => setFormData({ ...formData, maxUses: parseInt(e.target.value) || 0 })}
              className="w-full px-4 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Rotation Threshold (%)</label>
            <input
              type="number"
              min="0"
              max="100"
              value={formData.rotationThreshold}
              onChange={(e) => setFormData({ ...formData, rotationThreshold: parseInt(e.target.value) || 80 })}
              className="w-full px-4 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
            />
          </div>
        </>
      )}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Status</label>
        <select
          value={formData.status}
          onChange={(e) => setFormData({ ...formData, status: e.target.value as BaseAffiliateLink['status'] })}
          className="w-full px-4 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
        >
          <option value="active">Active</option>
          <option value="depleted">Depleted</option>
          <option value="archived">Archived</option>
        </select>
      </div>
      <div className="flex gap-2">
        <button
          onClick={handleSubmit}
          className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 rounded-lg transition-all flex items-center justify-center gap-2"
        >
          <Check className="w-4 h-4" />
          Save
        </button>
        <button
          onClick={onCancel}
          className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 rounded-lg transition-all flex items-center justify-center gap-2"
        >
          <X className="w-4 h-4" />
          Cancel
        </button>
      </div>
    </div>
  );
}



