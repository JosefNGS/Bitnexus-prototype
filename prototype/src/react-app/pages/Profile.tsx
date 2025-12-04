// Enhanced Profile Page with Comprehensive Fields and Activity Log

import { useEffect, useState } from "react";
import { useAuth } from "@/react-app/services/auth";
import { profileService } from "@/react-app/services/profile";
import { UserProfile, Address, PaymentMethod, ActivityLog } from "@/react-app/types";
import { 
  Wallet, Settings, Shield, Bell, LogOut, Share2, HelpCircle, 
  User, Mail, Phone, MapPin, Globe, Building, Briefcase, 
  CreditCard, Save, Edit2, X, Clock, Activity, CheckCircle2 
} from "lucide-react";
import SystemHelpModal from "../components/SystemHelpModal";
import { LoadingSpinner } from "../components/LoadingSpinner";

type ProfileTab = 'overview' | 'personal' | 'contact' | 'professional' | 'payment' | 'security' | 'activity';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [activities, setActivities] = useState<ActivityLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<ProfileTab>('overview');
  const [isEditing, setIsEditing] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Form state
  const [formData, setFormData] = useState<Partial<UserProfile>>({});

  useEffect(() => {
    loadProfile();
    loadActivityLog();
  }, []);

  const loadProfile = async () => {
    try {
      setIsLoading(true);
      const response = await profileService.getProfile();
      setProfile(response.profile);
      setFormData(response.profile);
    } catch (err: any) {
      setError(err.message || "Failed to load profile");
    } finally {
      setIsLoading(false);
    }
  };

  const loadActivityLog = async () => {
    try {
      const response = await profileService.getActivityLog(50, 0);
      setActivities(response.activities);
    } catch (err) {
      console.error("Failed to load activity log:", err);
    }
  };

  const handleSave = async () => {
    try {
      setIsSaving(true);
      setError(null);
      setSuccess(null);

      const response = await profileService.updateProfile(formData);
      setProfile(response.profile);
      setFormData(response.profile);
      setIsEditing(false);
      setSuccess("Profile updated successfully!");
      
      // Reload activity log to show the update
      await loadActivityLog();
    } catch (err: any) {
      setError(err.message || "Failed to update profile");
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    if (profile) {
      setFormData(profile);
    }
    setIsEditing(false);
    setError(null);
    setSuccess(null);
  };

  const handleLogout = async () => {
    await logout();
  };

  const updateFormField = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const updateAddressField = (field: keyof Address, value: string) => {
    setFormData(prev => ({
      ...prev,
      address: {
        ...prev.address,
        [field]: value,
      } as Address,
    }));
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const formatAction = (action: string) => {
    return action.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-bg-deep">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="p-4 pb-24 space-y-6">
      {/* Header */}
      <div className="text-center py-6">
        <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
          Profile
        </h1>
        <p className="text-gray-400">Manage your account settings</p>
      </div>

      {/* Success/Error Messages */}
      {success && (
        <div className="p-3 bg-green-500/20 border border-green-500/30 rounded-xl text-green-400 text-sm flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          {success}
        </div>
      )}
      {error && (
        <div className="p-3 bg-red-500/20 border border-red-500/30 rounded-xl text-red-400 text-sm">
          {error}
        </div>
      )}

      {/* Tabs */}
      <div className="bg-gray-900/50 rounded-xl p-1 flex gap-1 overflow-x-auto">
        {(['overview', 'personal', 'contact', 'professional', 'payment', 'security', 'activity'] as ProfileTab[]).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-all ${
              activeTab === tab
                ? "bg-purple-500 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-cyan-500/20 shadow-xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center overflow-hidden">
              {profile?.avatar ? (
                <img src={profile.avatar} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                <span className="text-white font-bold text-2xl">
                  {profile?.username?.[0]?.toUpperCase() || "U"}
                </span>
              )}
            </div>
            <div className="flex-1">
              <h2 className="text-white font-bold text-xl">{profile?.username || "User"}</h2>
              <p className="text-cyan-400 text-sm">{user?.email}</p>
              <div className="mt-2">
                <span className="px-3 py-1 bg-purple-500/20 rounded-full text-purple-400 text-xs font-semibold">
                  {user?.role?.replace('_', ' ').toUpperCase() || "USER"}
                </span>
              </div>
            </div>
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="p-2 bg-cyan-500/20 hover:bg-cyan-500/30 rounded-lg text-cyan-400 transition-all"
              >
                <Edit2 className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Quick Info */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-800/50 rounded-xl p-4">
              <div className="text-gray-400 text-xs mb-1">Bio</div>
              <div className="text-white text-sm">{profile?.bio || "No bio set"}</div>
            </div>
            <div className="bg-gray-800/50 rounded-xl p-4">
              <div className="text-gray-400 text-xs mb-1">Timezone</div>
              <div className="text-white text-sm">{profile?.timezone || "UTC"}</div>
            </div>
          </div>
        </div>
      )}

      {/* Personal Information Tab */}
      {activeTab === 'personal' && (
        <div className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-cyan-500/20 shadow-xl space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold text-lg">Personal Information</h3>
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-2 px-4 py-2 bg-cyan-500/20 hover:bg-cyan-500/30 rounded-lg text-cyan-400 transition-all"
              >
                <Edit2 className="w-4 h-4" />
                Edit
              </button>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-gray-400 text-sm mb-2">Username</label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.username || ""}
                  onChange={(e) => updateFormField('username', e.target.value)}
                  className="w-full bg-gray-800/50 border border-cyan-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                />
              ) : (
                <div className="w-full bg-gray-800/50 border border-gray-700/30 rounded-xl px-4 py-3 text-white">
                  {profile?.username || "Not set"}
                </div>
              )}
            </div>

            <div>
              <label className="block text-gray-400 text-sm mb-2">Bio</label>
              {isEditing ? (
                <textarea
                  value={formData.bio || ""}
                  onChange={(e) => updateFormField('bio', e.target.value)}
                  rows={4}
                  className="w-full bg-gray-800/50 border border-cyan-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  placeholder="Tell us about yourself..."
                />
              ) : (
                <div className="w-full bg-gray-800/50 border border-gray-700/30 rounded-xl px-4 py-3 text-white min-h-[100px]">
                  {profile?.bio || "No bio set"}
                </div>
              )}
            </div>

            <div>
              <label className="block text-gray-400 text-sm mb-2">Avatar URL</label>
              {isEditing ? (
                <input
                  type="url"
                  value={formData.avatar || ""}
                  onChange={(e) => updateFormField('avatar', e.target.value)}
                  className="w-full bg-gray-800/50 border border-cyan-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  placeholder="https://example.com/avatar.jpg"
                />
              ) : (
                <div className="w-full bg-gray-800/50 border border-gray-700/30 rounded-xl px-4 py-3 text-white">
                  {profile?.avatar || "No avatar set"}
                </div>
              )}
            </div>
          </div>

          {isEditing && (
            <div className="flex gap-3 pt-4">
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="flex-1 bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Save className="w-5 h-5" />
                {isSaving ? "Saving..." : "Save Changes"}
              </button>
              <button
                onClick={handleCancel}
                className="px-6 bg-gray-800/50 hover:bg-gray-800 border border-gray-700/30 text-gray-400 font-medium py-3 rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <X className="w-5 h-5" />
                Cancel
              </button>
            </div>
          )}
        </div>
      )}

      {/* Contact Information Tab */}
      {activeTab === 'contact' && (
        <div className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-cyan-500/20 shadow-xl space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold text-lg">Contact Information</h3>
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-2 px-4 py-2 bg-cyan-500/20 hover:bg-cyan-500/30 rounded-lg text-cyan-400 transition-all"
              >
                <Edit2 className="w-4 h-4" />
                Edit
              </button>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-gray-400 text-sm mb-2">Email</label>
              {isEditing ? (
                <input
                  type="email"
                  value={formData.email || ""}
                  onChange={(e) => updateFormField('email', e.target.value)}
                  className="w-full bg-gray-800/50 border border-cyan-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                />
              ) : (
                <div className="w-full bg-gray-800/50 border border-gray-700/30 rounded-xl px-4 py-3 text-white">
                  {profile?.email || user?.email || "Not set"}
                </div>
              )}
            </div>

            <div>
              <label className="block text-gray-400 text-sm mb-2">Phone Number</label>
              {isEditing ? (
                <input
                  type="tel"
                  value={formData.phoneNumber || ""}
                  onChange={(e) => updateFormField('phoneNumber', e.target.value)}
                  className="w-full bg-gray-800/50 border border-cyan-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  placeholder="+1-555-0100"
                />
              ) : (
                <div className="w-full bg-gray-800/50 border border-gray-700/30 rounded-xl px-4 py-3 text-white">
                  {profile?.phoneNumber || "Not set"}
                </div>
              )}
            </div>

            {/* Address */}
            <div className="space-y-3 pt-2">
              <label className="block text-gray-400 text-sm">Address</label>
              {isEditing ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={formData.address?.street || ""}
                    onChange={(e) => updateAddressField('street', e.target.value)}
                    placeholder="Street Address"
                    className="w-full bg-gray-800/50 border border-cyan-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={formData.address?.city || ""}
                      onChange={(e) => updateAddressField('city', e.target.value)}
                      placeholder="City"
                      className="w-full bg-gray-800/50 border border-cyan-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                    />
                    <input
                      type="text"
                      value={formData.address?.state || ""}
                      onChange={(e) => updateAddressField('state', e.target.value)}
                      placeholder="State"
                      className="w-full bg-gray-800/50 border border-cyan-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={formData.address?.postalCode || ""}
                      onChange={(e) => updateAddressField('postalCode', e.target.value)}
                      placeholder="Postal Code"
                      className="w-full bg-gray-800/50 border border-cyan-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                    />
                    <input
                      type="text"
                      value={formData.address?.country || ""}
                      onChange={(e) => updateAddressField('country', e.target.value)}
                      placeholder="Country"
                      className="w-full bg-gray-800/50 border border-cyan-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                    />
                  </div>
                </div>
              ) : (
                <div className="w-full bg-gray-800/50 border border-gray-700/30 rounded-xl px-4 py-3 text-white">
                  {profile?.address?.formatted || profile?.address ? 
                    `${profile.address.street || ''}, ${profile.address.city || ''}, ${profile.address.state || ''} ${profile.address.postalCode || ''}, ${profile.address.country || ''}`.replace(/^,\s*|,\s*$/g, '') || "Not set"
                    : "Not set"}
                </div>
              )}
            </div>
          </div>

          {isEditing && (
            <div className="flex gap-3 pt-4">
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="flex-1 bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Save className="w-5 h-5" />
                {isSaving ? "Saving..." : "Save Changes"}
              </button>
              <button
                onClick={handleCancel}
                className="px-6 bg-gray-800/50 hover:bg-gray-800 border border-gray-700/30 text-gray-400 font-medium py-3 rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <X className="w-5 h-5" />
                Cancel
              </button>
            </div>
          )}
        </div>
      )}

      {/* Professional Information Tab */}
      {activeTab === 'professional' && (
        <div className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-cyan-500/20 shadow-xl space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold text-lg">Professional Information</h3>
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-2 px-4 py-2 bg-cyan-500/20 hover:bg-cyan-500/30 rounded-lg text-cyan-400 transition-all"
              >
                <Edit2 className="w-4 h-4" />
                Edit
              </button>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-gray-400 text-sm mb-2">Website</label>
              {isEditing ? (
                <input
                  type="url"
                  value={formData.website || ""}
                  onChange={(e) => updateFormField('website', e.target.value)}
                  className="w-full bg-gray-800/50 border border-cyan-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  placeholder="https://example.com"
                />
              ) : (
                <div className="w-full bg-gray-800/50 border border-gray-700/30 rounded-xl px-4 py-3 text-white">
                  {profile?.website || "Not set"}
                </div>
              )}
            </div>

            <div>
              <label className="block text-gray-400 text-sm mb-2">Company</label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.company || ""}
                  onChange={(e) => updateFormField('company', e.target.value)}
                  className="w-full bg-gray-800/50 border border-cyan-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                />
              ) : (
                <div className="w-full bg-gray-800/50 border border-gray-700/30 rounded-xl px-4 py-3 text-white">
                  {profile?.company || "Not set"}
                </div>
              )}
            </div>

            <div>
              <label className="block text-gray-400 text-sm mb-2">Job Title</label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.jobTitle || ""}
                  onChange={(e) => updateFormField('jobTitle', e.target.value)}
                  className="w-full bg-gray-800/50 border border-cyan-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                />
              ) : (
                <div className="w-full bg-gray-800/50 border border-gray-700/30 rounded-xl px-4 py-3 text-white">
                  {profile?.jobTitle || "Not set"}
                </div>
              )}
            </div>

            <div>
              <label className="block text-gray-400 text-sm mb-2">Social Links</label>
              {isEditing ? (
                <div className="space-y-2">
                  {['twitter', 'linkedin', 'facebook', 'instagram'].map((platform) => (
                    <input
                      key={platform}
                      type="url"
                      value={formData.socialLinks?.[platform] || ""}
                      onChange={(e) => {
                        const newLinks = { ...formData.socialLinks, [platform]: e.target.value };
                        updateFormField('socialLinks', newLinks);
                      }}
                      placeholder={`${platform.charAt(0).toUpperCase() + platform.slice(1)} URL`}
                      className="w-full bg-gray-800/50 border border-cyan-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                    />
                  ))}
                </div>
              ) : (
                <div className="space-y-2">
                  {Object.entries(profile?.socialLinks || {}).map(([platform, url]) => (
                    <div key={platform} className="w-full bg-gray-800/50 border border-gray-700/30 rounded-xl px-4 py-3 text-white">
                      <span className="text-gray-400 text-sm capitalize">{platform}: </span>
                      <a href={url} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">
                        {url}
                      </a>
                    </div>
                  ))}
                  {(!profile?.socialLinks || Object.keys(profile.socialLinks).length === 0) && (
                    <div className="w-full bg-gray-800/50 border border-gray-700/30 rounded-xl px-4 py-3 text-gray-400">
                      No social links set
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {isEditing && (
            <div className="flex gap-3 pt-4">
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="flex-1 bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Save className="w-5 h-5" />
                {isSaving ? "Saving..." : "Save Changes"}
              </button>
              <button
                onClick={handleCancel}
                className="px-6 bg-gray-800/50 hover:bg-gray-800 border border-gray-700/30 text-gray-400 font-medium py-3 rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <X className="w-5 h-5" />
                Cancel
              </button>
            </div>
          )}
        </div>
      )}

      {/* Payment Methods Tab */}
      {activeTab === 'payment' && (
        <div className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-cyan-500/20 shadow-xl space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold text-lg">Payment Methods</h3>
          </div>

          {profile?.paymentMethods && profile.paymentMethods.length > 0 ? (
            <div className="space-y-3">
              {profile.paymentMethods.map((method) => (
                <div key={method.id} className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/30">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-white font-medium capitalize">{method.type.replace('_', ' ')}</div>
                      {method.accountName && <div className="text-gray-400 text-sm">{method.accountName}</div>}
                      {method.accountNumber && <div className="text-gray-400 text-sm">****{method.accountNumber}</div>}
                    </div>
                    <div className="flex items-center gap-2">
                      {method.isDefault && (
                        <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded">Default</span>
                      )}
                      {method.isVerified && (
                        <span className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded">Verified</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-400">
              <CreditCard className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No payment methods added</p>
            </div>
          )}

          <div className="pt-4">
            <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/30">
              <div className="text-gray-400 text-sm mb-2">Wallet Address</div>
              <div className="text-white font-mono text-sm break-all">
                {profile?.walletAddress || "Not set"}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Security & Preferences Tab */}
      {activeTab === 'security' && (
        <div className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-cyan-500/20 shadow-xl space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold text-lg">Security & Preferences</h3>
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-2 px-4 py-2 bg-cyan-500/20 hover:bg-cyan-500/30 rounded-lg text-cyan-400 transition-all"
              >
                <Edit2 className="w-4 h-4" />
                Edit
              </button>
            )}
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-xl border border-gray-700/30">
              <div>
                <div className="text-white font-medium">Two-Factor Authentication</div>
                <div className="text-gray-400 text-sm">Add an extra layer of security</div>
              </div>
              {isEditing ? (
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.twoFactorEnabled || false}
                    onChange={(e) => updateFormField('twoFactorEnabled', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-cyan-500/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500"></div>
                </label>
              ) : (
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  profile?.twoFactorEnabled ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'
                }`}>
                  {profile?.twoFactorEnabled ? 'Enabled' : 'Disabled'}
                </span>
              )}
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-xl border border-gray-700/30">
              <div>
                <div className="text-white font-medium">Notifications</div>
                <div className="text-gray-400 text-sm">Receive system notifications</div>
              </div>
              {isEditing ? (
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.notificationsEnabled || false}
                    onChange={(e) => updateFormField('notificationsEnabled', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-cyan-500/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500"></div>
                </label>
              ) : (
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  profile?.notificationsEnabled ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'
                }`}>
                  {profile?.notificationsEnabled ? 'Enabled' : 'Disabled'}
                </span>
              )}
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-gray-400 text-sm mb-2">Timezone</label>
                {isEditing ? (
                  <select
                    value={formData.timezone || "UTC"}
                    onChange={(e) => updateFormField('timezone', e.target.value)}
                    className="w-full bg-gray-800/50 border border-cyan-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  >
                    <option value="UTC">UTC</option>
                    <option value="America/New_York">America/New_York</option>
                    <option value="America/Los_Angeles">America/Los_Angeles</option>
                    <option value="Europe/London">Europe/London</option>
                    <option value="Asia/Tokyo">Asia/Tokyo</option>
                  </select>
                ) : (
                  <div className="w-full bg-gray-800/50 border border-gray-700/30 rounded-xl px-4 py-3 text-white">
                    {profile?.timezone || "UTC"}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-gray-400 text-sm mb-2">Locale</label>
                {isEditing ? (
                  <select
                    value={formData.locale || "en-US"}
                    onChange={(e) => updateFormField('locale', e.target.value)}
                    className="w-full bg-gray-800/50 border border-cyan-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  >
                    <option value="en-US">English (US)</option>
                    <option value="en-GB">English (UK)</option>
                    <option value="es-ES">Spanish</option>
                    <option value="fr-FR">French</option>
                  </select>
                ) : (
                  <div className="w-full bg-gray-800/50 border border-gray-700/30 rounded-xl px-4 py-3 text-white">
                    {profile?.locale || "en-US"}
                  </div>
                )}
              </div>
            </div>
          </div>

          {isEditing && (
            <div className="flex gap-3 pt-4">
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="flex-1 bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Save className="w-5 h-5" />
                {isSaving ? "Saving..." : "Save Changes"}
              </button>
              <button
                onClick={handleCancel}
                className="px-6 bg-gray-800/50 hover:bg-gray-800 border border-gray-700/30 text-gray-400 font-medium py-3 rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <X className="w-5 h-5" />
                Cancel
              </button>
            </div>
          )}
        </div>
      )}

      {/* Activity Log Tab */}
      {activeTab === 'activity' && (
        <div className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-cyan-500/20 shadow-xl">
          <div className="flex items-center gap-2 mb-6">
            <Activity className="w-5 h-5 text-cyan-400" />
            <h3 className="text-white font-semibold text-lg">Activity Log</h3>
          </div>

          {activities.length > 0 ? (
            <div className="space-y-3">
              {activities.map((activity) => (
                <div key={activity.id} className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/30">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="text-white font-medium mb-1">{formatAction(activity.action)}</div>
                      {Object.keys(activity.details).length > 0 && (
                        <div className="text-gray-400 text-sm">
                          {JSON.stringify(activity.details, null, 2)}
                        </div>
                      )}
                    </div>
                    <div className="text-gray-500 text-xs ml-4 whitespace-nowrap">
                      {formatDate(activity.timestamp)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-400">
              <Clock className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No activity recorded</p>
            </div>
          )}
        </div>
      )}

      {/* Logout Button */}
      <button
        onClick={handleLogout}
        className="w-full bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 text-red-400 font-semibold py-4 rounded-xl transition-all flex items-center justify-center gap-2"
      >
        <LogOut className="w-5 h-5" />
        <span>Logout</span>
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
