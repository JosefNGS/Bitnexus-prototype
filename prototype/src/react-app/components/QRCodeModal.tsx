import { useState, useEffect } from "react";
import { X, Download, RefreshCw, Palette, Settings } from "lucide-react";
import { affiliateService } from "@/react-app/services/affiliate";
import { LoadingSpinner } from "@/react-app/components/LoadingSpinner";
import type { AffiliateLink } from "@/react-app/types";

interface QRCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  link: AffiliateLink;
}

export default function QRCodeModal({ isOpen, onClose, link }: QRCodeModalProps) {
  const [qrCodeData, setQrCodeData] = useState<{
    qrCodeUrl: string;
    linkUrl: string;
    customization: {
      size: string;
      format: string;
      color: string;
      bgcolor: string;
      margin: string;
      ecc: string;
    };
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showCustomization, setShowCustomization] = useState(false);
  const [customization, setCustomization] = useState({
    size: '300x300',
    format: 'png' as 'png' | 'svg' | 'pdf',
    color: '000000',
    bgcolor: 'FFFFFF',
    margin: '1',
    ecc: 'M' as 'L' | 'M' | 'Q' | 'H',
  });

  useEffect(() => {
    if (isOpen && link) {
      loadQRCode();
    }
  }, [isOpen, link]);

  const loadQRCode = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await affiliateService.getQRCode(link.id, customization);
      setQrCodeData(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load QR code');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async () => {
    try {
      setLoading(true);
      await affiliateService.downloadQRCode(link.id, customization);
    } catch (err: any) {
      setError(err.message || 'Failed to download QR code');
    } finally {
      setLoading(false);
    }
  };

  const handleCustomize = async () => {
    await loadQRCode();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-gradient-to-br from-gray-900/95 to-gray-900/80 backdrop-blur-xl rounded-2xl p-6 max-w-2xl w-full border border-purple-500/20 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-2xl font-bold text-white mb-1">QR Code</h3>
            <p className="text-gray-400 text-sm">{link.productName}</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
            {error}
          </div>
        )}

        {loading && !qrCodeData ? (
          <div className="flex justify-center py-12">
            <LoadingSpinner />
          </div>
        ) : qrCodeData ? (
          <div className="space-y-6">
            {/* QR Code Display */}
            <div className="flex flex-col items-center">
              <div className="bg-white p-4 rounded-lg mb-4">
                <img 
                  src={qrCodeData.qrCodeUrl} 
                  alt="QR Code" 
                  className="w-64 h-64"
                />
              </div>
              <p className="text-gray-400 text-sm text-center max-w-md break-all">
                {qrCodeData.linkUrl}
              </p>
            </div>

            {/* Customization Panel */}
            {showCustomization && (
              <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/30">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-semibold text-white flex items-center gap-2">
                    <Settings className="w-5 h-5" />
                    Customization
                  </h4>
                  <button
                    onClick={() => setShowCustomization(false)}
                    className="text-gray-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Size
                    </label>
                    <select
                      value={customization.size}
                      onChange={(e) => setCustomization({ ...customization, size: e.target.value })}
                      className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-purple-500 text-sm"
                    >
                      <option value="200x200">200x200 (Small)</option>
                      <option value="300x300">300x300 (Medium)</option>
                      <option value="500x500">500x500 (Large)</option>
                      <option value="1000x1000">1000x1000 (Extra Large)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Format
                    </label>
                    <select
                      value={customization.format}
                      onChange={(e) => setCustomization({ ...customization, format: e.target.value as any })}
                      className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-purple-500 text-sm"
                    >
                      <option value="png">PNG</option>
                      <option value="svg">SVG</option>
                      <option value="pdf">PDF</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Color
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="color"
                        value={`#${customization.color}`}
                        onChange={(e) => setCustomization({ ...customization, color: e.target.value.replace('#', '') })}
                        className="w-12 h-10 rounded border border-gray-700 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={customization.color}
                        onChange={(e) => setCustomization({ ...customization, color: e.target.value.replace('#', '') })}
                        className="flex-1 px-3 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-purple-500 text-sm"
                        placeholder="000000"
                        maxLength={6}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Background
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="color"
                        value={`#${customization.bgcolor}`}
                        onChange={(e) => setCustomization({ ...customization, bgcolor: e.target.value.replace('#', '') })}
                        className="w-12 h-10 rounded border border-gray-700 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={customization.bgcolor}
                        onChange={(e) => setCustomization({ ...customization, bgcolor: e.target.value.replace('#', '') })}
                        className="flex-1 px-3 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-purple-500 text-sm"
                        placeholder="FFFFFF"
                        maxLength={6}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Margin
                    </label>
                    <select
                      value={customization.margin}
                      onChange={(e) => setCustomization({ ...customization, margin: e.target.value })}
                      className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-purple-500 text-sm"
                    >
                      <option value="0">None</option>
                      <option value="1">Small</option>
                      <option value="2">Medium</option>
                      <option value="4">Large</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Error Correction
                    </label>
                    <select
                      value={customization.ecc}
                      onChange={(e) => setCustomization({ ...customization, ecc: e.target.value as any })}
                      className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-purple-500 text-sm"
                    >
                      <option value="L">L (Low - ~7%)</option>
                      <option value="M">M (Medium - ~15%)</option>
                      <option value="Q">Q (Quartile - ~25%)</option>
                      <option value="H">H (High - ~30%)</option>
                    </select>
                  </div>
                </div>
                <button
                  onClick={handleCustomize}
                  disabled={loading}
                  className="w-full mt-4 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 rounded-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                  Apply Customization
                </button>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowCustomization(!showCustomization)}
                className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <Palette className="w-5 h-5" />
                {showCustomization ? 'Hide' : 'Customize'}
              </button>
              <button
                onClick={handleDownload}
                disabled={loading}
                className="flex-1 bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white font-semibold py-3 rounded-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                Download
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}



