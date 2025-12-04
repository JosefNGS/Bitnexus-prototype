import { useEffect, useState } from "react";

import { useAuth } from "@/react-app/services/auth";

import { Wallet, Settings, Shield, Bell, LogOut, Share2, HelpCircle } from "lucide-react";

import SystemHelpModal from "../components/SystemHelpModal";



export default function ProfilePage() {

  const { user, logout } = useAuth();

  const [profile, setProfile] = useState<any>(null);

  const [showHelpModal, setShowHelpModal] = useState(false);



  useEffect(() => {

    fetch("/api/users/me")

      .then(res => res.json())

      .then(data => setProfile(data.profile));

  }, []);



  const handleLogout = async () => {

    await logout();

  };



  return (

    <div className="p-4 pb-24 space-y-6">

      {/* Header */}

      <div className="text-center py-6">

        <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">

          Profile

        </h1>

        <p className="text-gray-400">Account Settings</p>

      </div>



      {/* Profile Card */}

      <div className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-cyan-500/20 shadow-xl">

        <div className="flex items-center gap-4 mb-6">

          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center overflow-hidden">

            {profile?.avatar_url ? (

              <img src={profile.avatar_url} alt="Avatar" className="w-full h-full object-cover" />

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

                {profile?.rank || "Tier 1"}

              </span>

            </div>

          </div>

        </div>



        {/* NXC Balance Widget */}

        <div className="bg-gradient-to-br from-yellow-600/30 via-yellow-500/20 to-yellow-600/30 rounded-xl p-4 border border-yellow-500/40 mb-4">

          <div className="flex items-center justify-between mb-2">

            <span className="text-yellow-200 text-sm font-medium">NXC Balance</span>

            <Wallet className="w-5 h-5 text-yellow-400" />

          </div>

          <div className="flex items-center justify-between">

            <div>

              <div className="text-white font-bold text-2xl">NXC {profile?.nxc_balance?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) || "0.00"}</div>

              <div className="text-yellow-200 text-xs mt-1">Required for all API usage</div>

            </div>

            <button className="px-4 py-2 bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white font-semibold rounded-lg text-sm transition-all transform hover:scale-105">

              Top Up

            </button>

          </div>

        </div>



        {/* Talent Token Widget */}

        <div className="bg-gradient-to-br from-yellow-600/20 via-yellow-500/10 to-yellow-600/20 rounded-xl p-4 border border-yellow-500/30">

          <div className="flex items-center justify-between mb-2">

            <span className="text-yellow-200 text-sm font-medium">Personal Talent Token</span>

            <Wallet className="w-5 h-5 text-yellow-400" />

          </div>

          <div className="flex items-center justify-between">

            <div>

              <div className="text-white font-bold text-lg">TKR-{profile?.username?.toUpperCase() || "USER"}</div>

              <div className="text-yellow-200 text-sm">Price: ${profile?.talent_token_price?.toFixed(2) || "0.00"}</div>

            </div>

            <div className="text-right">

              <div className="text-gray-400 text-xs">Market Cap</div>

              <div className="text-white font-semibold">${profile?.talent_token_market_cap?.toFixed(2) || "0.00"}</div>

            </div>

          </div>

        </div>

      </div>



      {/* Settings Menu */}

      <div className="space-y-3">

        <button className="w-full bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-xl p-4 border border-gray-700/30 hover:border-cyan-500/30 transition-all shadow-xl flex items-center justify-between group">

          <div className="flex items-center gap-3">

            <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center group-hover:bg-cyan-500/30 transition-all">

              <Wallet className="w-5 h-5 text-cyan-400" />

            </div>

            <span className="text-white font-medium">Wallet Connect</span>

          </div>

          <Share2 className="w-5 h-5 text-gray-400 group-hover:text-cyan-400 transition-all" />

        </button>



        <button className="w-full bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-xl p-4 border border-gray-700/30 hover:border-cyan-500/30 transition-all shadow-xl flex items-center justify-between group">

          <div className="flex items-center gap-3">

            <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center group-hover:bg-cyan-500/30 transition-all">

              <Shield className="w-5 h-5 text-cyan-400" />

            </div>

            <span className="text-white font-medium">Account Security</span>

          </div>

          <Share2 className="w-5 h-5 text-gray-400 group-hover:text-cyan-400 transition-all" />

        </button>



        <button className="w-full bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-xl p-4 border border-gray-700/30 hover:border-cyan-500/30 transition-all shadow-xl flex items-center justify-between group">

          <div className="flex items-center gap-3">

            <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center group-hover:bg-cyan-500/30 transition-all">

              <Share2 className="w-5 h-5 text-cyan-400" />

            </div>

            <span className="text-white font-medium">Connect Socials</span>

          </div>

          <Share2 className="w-5 h-5 text-gray-400 group-hover:text-cyan-400 transition-all" />

        </button>



        <button className="w-full bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-xl p-4 border border-gray-700/30 hover:border-cyan-500/30 transition-all shadow-xl flex items-center justify-between group">

          <div className="flex items-center gap-3">

            <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center group-hover:bg-cyan-500/30 transition-all">

              <Bell className="w-5 h-5 text-cyan-400" />

            </div>

            <span className="text-white font-medium">Notifications</span>

          </div>

          <Share2 className="w-5 h-5 text-gray-400 group-hover:text-cyan-400 transition-all" />

        </button>



        <button className="w-full bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-xl p-4 border border-gray-700/30 hover:border-cyan-500/30 transition-all shadow-xl flex items-center justify-between group">

          <div className="flex items-center gap-3">

            <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center group-hover:bg-cyan-500/30 transition-all">

              <Settings className="w-5 h-5 text-cyan-400" />

            </div>

            <span className="text-white font-medium">General Settings</span>

          </div>

          <Share2 className="w-5 h-5 text-gray-400 group-hover:text-cyan-400 transition-all" />

        </button>

      </div>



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

