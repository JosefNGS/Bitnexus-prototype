import { useState } from "react";
import { X, Link as LinkIcon, Copy, Check, AlertCircle } from "lucide-react";
import { affiliateService } from "@/react-app/services/affiliate";
import { copyToClipboard } from "@/react-app/utils";
import { SUCCESS_MESSAGES } from "@/react-app/constants";
import type { LinkCustomization, Product } from "@/react-app/types";

interface LinkCustomizationModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product;
  onLinkCreated?: (linkId: string) => void;
}

export default function LinkCustomizationModal({
  isOpen,
  onClose,
  product,
  onLinkCreated,
}: LinkCustomizationModalProps) {
  const [customization, setCustomization] = useState<LinkCustomization>({
    utm_source: '',
    utm_medium: '',
    utm_campaign: '',
    utm_term: '',
    utm_content: '',
  });
  const [notes, setNotes] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdLink, setCreatedLink] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const validateForm = (): string | null => {
    // Validate UTM parameters
    if (customization.utm_source && customization.utm_source.length > 100) {
      return 'UTM Source must be 100 characters or less';
    }
    if (customization.utm_medium && customization.utm_medium.length > 100) {
      return 'UTM Medium must be 100 characters or less';
    }
    if (customization.utm_campaign && customization.utm_campaign.length > 100) {
      return 'UTM Campaign must be 100 characters or less';
    }
    if (customization.utm_term && customization.utm_term.length > 100) {
      return 'UTM Term must be 100 characters or less';
    }
    if (customization.utm_content && customization.utm_content.length > 100) {
      return 'UTM Content must be 100 characters or less';
    }
    
    // Validate notes
    if (notes && notes.length > 500) {
      return 'Notes must be 500 characters or less';
    }

    // Validate tags
    if (tags.length > 10) {
      return 'Maximum 10 tags allowed';
    }
    for (const tag of tags) {
      if (tag.length > 30) {
        return 'Each tag must be 30 characters or less';
      }
      if (!/^[a-zA-Z0-9_-]+$/.test(tag)) {
        return 'Tags can only contain letters, numbers, underscores, and hyphens';
      }
    }

    return null;
  };

  const handleAddTag = () => {
    if (!tagInput.trim()) return;
    
    const trimmedTag = tagInput.trim().toLowerCase();
    if (tags.includes(trimmedTag)) {
      setTagInput('');
      return;
    }
    
    if (tags.length >= 10) {
      setError('Maximum 10 tags allowed');
      return;
    }

    if (!/^[a-zA-Z0-9_-]+$/.test(trimmedTag)) {
      setError('Tags can only contain letters, numbers, underscores, and hyphens');
      return;
    }

    setTags([...tags, trimmedTag]);
    setTagInput('');
    setError(null);
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleSubmit = async () => {
    setError(null);
    
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);
      
      // Clean up empty UTM parameters
      const cleanCustomization: LinkCustomization = {};
      if (customization.utm_source?.trim()) cleanCustomization.utm_source = customization.utm_source.trim();
      if (customization.utm_medium?.trim()) cleanCustomization.utm_medium = customization.utm_medium.trim();
      if (customization.utm_campaign?.trim()) cleanCustomization.utm_campaign = customization.utm_campaign.trim();
      if (customization.utm_term?.trim()) cleanCustomization.utm_term = customization.utm_term.trim();
      if (customization.utm_content?.trim()) cleanCustomization.utm_content = customization.utm_content.trim();

      const link = await affiliateService.createLink(product.id, {
        ...cleanCustomization,
        notes: notes.trim() || undefined,
        tags: tags.length > 0 ? tags : undefined,
      });

      setCreatedLink(link.url);
      if (onLinkCreated) {
        onLinkCreated(link.id);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to create affiliate link');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!createdLink) return;
    const success = await copyToClipboard(createdLink);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleClose = () => {
    setCustomization({
      utm_source: '',
      utm_medium: '',
      utm_campaign: '',
      utm_term: '',
      utm_content: '',
    });
    setNotes('');
    setTags([]);
    setTagInput('');
    setError(null);
    setCreatedLink(null);
    setCopied(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-gradient-to-br from-gray-900/95 to-gray-900/80 backdrop-blur-xl rounded-2xl p-6 max-w-2xl w-full border border-purple-500/20 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">Create Affiliate Link</h2>
            <p className="text-gray-400 text-sm">{product.name}</p>
          </div>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {createdLink ? (
          <div className="space-y-4">
            <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
              <div className="flex items-center gap-2 text-green-400 mb-2">
                <Check className="w-5 h-5" />
                <span className="font-semibold">Link Created Successfully!</span>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3 mt-3">
                <div className="flex items-center gap-2 text-sm text-gray-300 mb-2">
                  <LinkIcon className="w-4 h-4" />
                  <span>Your Affiliate Link:</span>
                </div>
                <div className="flex items-center gap-2">
                  <code className="flex-1 text-cyan-400 break-all text-sm">{createdLink}</code>
                  <button
                    onClick={handleCopy}
                    className="p-2 bg-gray-700/50 hover:bg-gray-700 border border-cyan-500/30 text-cyan-400 rounded-lg transition-all"
                    title="Copy link"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-xl transition-all"
            >
              Done
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 flex items-center gap-2 text-red-400">
                <AlertCircle className="w-5 h-5" />
                <span className="text-sm">{error}</span>
              </div>
            )}

            {/* UTM Parameters */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">UTM Parameters (Optional)</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    UTM Source <span className="text-gray-500">(e.g., instagram, email, website)</span>
                  </label>
                  <input
                    type="text"
                    value={customization.utm_source || ''}
                    onChange={(e) => setCustomization({ ...customization, utm_source: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                    placeholder="instagram"
                    maxLength={100}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    UTM Medium <span className="text-gray-500">(e.g., social, email, organic)</span>
                  </label>
                  <input
                    type="text"
                    value={customization.utm_medium || ''}
                    onChange={(e) => setCustomization({ ...customization, utm_medium: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                    placeholder="social"
                    maxLength={100}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    UTM Campaign <span className="text-gray-500">(e.g., summer_sale, product_launch)</span>
                  </label>
                  <input
                    type="text"
                    value={customization.utm_campaign || ''}
                    onChange={(e) => setCustomization({ ...customization, utm_campaign: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                    placeholder="summer_sale"
                    maxLength={100}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    UTM Term <span className="text-gray-500">(Keywords - optional)</span>
                  </label>
                  <input
                    type="text"
                    value={customization.utm_term || ''}
                    onChange={(e) => setCustomization({ ...customization, utm_term: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                    placeholder="crypto trading"
                    maxLength={100}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    UTM Content <span className="text-gray-500">(Specific content identifier - optional)</span>
                  </label>
                  <input
                    type="text"
                    value={customization.utm_content || ''}
                    onChange={(e) => setCustomization({ ...customization, utm_content: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                    placeholder="banner_ad"
                    maxLength={100}
                  />
                </div>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Notes <span className="text-gray-500">(Optional - for your reference)</span>
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                placeholder="Add notes about this link..."
                rows={3}
                maxLength={500}
              />
              <div className="text-xs text-gray-500 mt-1 text-right">{notes.length}/500</div>
            </div>

            {/* Tags */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Tags <span className="text-gray-500">(Optional - for organization)</span>
              </label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddTag();
                    }
                  }}
                  className="flex-1 px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                  placeholder="Add a tag and press Enter"
                  maxLength={30}
                />
                <button
                  onClick={handleAddTag}
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg transition-all"
                >
                  Add
                </button>
              </div>
              {tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-lg text-sm border border-cyan-500/30"
                    >
                      {tag}
                      <button
                        onClick={() => handleRemoveTag(tag)}
                        className="hover:text-cyan-300"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
              <div className="text-xs text-gray-500 mt-1">{tags.length}/10 tags</div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              <button
                onClick={handleClose}
                className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 rounded-xl transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="flex-1 bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white font-semibold py-3 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Creating...' : 'Create Link'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}



