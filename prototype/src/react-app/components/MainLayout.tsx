// Main Layout Component - Desktop Sidebar + Mobile Bottom Nav

import { Outlet, useNavigate, useLocation } from "react-router";
import { useState, useEffect } from "react";
import {
  Trophy,
  Wallet,
  Sparkles,
  ShoppingBag,
  Users,
  MessageSquare,
  GraduationCap,
  User,
  Menu,
  X,
  Bell,
  Search,
  ChevronLeft,
} from "lucide-react";
import { useAuth } from "@/react-app/services/auth";
import { useTenant } from "@/react-app/contexts/TenantContext";
import { ROUTES } from "@/react-app/constants";
import { formatCurrency } from "@/react-app/utils";
import TenantSelector from "@/react-app/components/TenantSelector";

interface NavItem {
  path: string;
  label: string;
  icon: React.ReactNode;
  mobileOnly?: boolean;
}

const navItems: NavItem[] = [
  { path: ROUTES.HOME, label: "Arena", icon: <Trophy className="w-5 h-5" /> },
  { path: ROUTES.DASHBOARD, label: "Fortuna", icon: <Wallet className="w-5 h-5" /> },
  { path: ROUTES.CREATOR, label: "Creator", icon: <Sparkles className="w-5 h-5" /> },
  { path: ROUTES.MARKETPLACE, label: "Marketplace", icon: <ShoppingBag className="w-5 h-5" /> },
  { path: ROUTES.ALLIANCE, label: "Alliance", icon: <Users className="w-5 h-5" /> },
  { path: ROUTES.COMMS, label: "Comms", icon: <MessageSquare className="w-5 h-5" />, mobileOnly: true },
  { path: ROUTES.ACADEMY, label: "Academy", icon: <GraduationCap className="w-5 h-5" /> },
  { path: ROUTES.AFFILIATE, label: "Affiliate", icon: <ShoppingBag className="w-5 h-5" /> },
  { path: ROUTES.FORUM, label: "Forum", icon: <MessageSquare className="w-5 h-5" /> },
  { path: ROUTES.FRIENDS, label: "Friends", icon: <Users className="w-5 h-5" /> },
  { path: ROUTES.PROFILE, label: "Profile", icon: <User className="w-5 h-5" /> },
];

// Mobile core tabs (5 main tabs)
const mobileCoreTabs = [
  { path: ROUTES.HOME, label: "Arena", icon: <Trophy className="w-5 h-5" /> },
  { path: ROUTES.DASHBOARD, label: "Fortuna", icon: <Wallet className="w-5 h-5" /> },
  { path: ROUTES.CREATOR, label: "Creator", icon: <Sparkles className="w-5 h-5" /> },
  { path: ROUTES.ALLIANCE, label: "Alliance", icon: <Users className="w-5 h-5" /> },
  { path: ROUTES.COMMS, label: "Comms", icon: <MessageSquare className="w-5 h-5" /> },
];

export default function MainLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { currentTenant } = useTenant();
  const [isDesktop, setIsDesktop] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [nxcBalance, setNxcBalance] = useState(0); // TODO: Fetch from API

  // Detect screen size
  useEffect(() => {
    const checkScreen = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    
    checkScreen();
    window.addEventListener('resize', checkScreen);
    return () => window.removeEventListener('resize', checkScreen);
  }, []);

  // Fetch NXC balance (TODO: Replace with real API call)
  useEffect(() => {
    // TODO: Fetch from dashboardService.getDashboardData()
    // For now, placeholder
  }, []);

  const isActive = (path: string) => {
    if (path === ROUTES.HOME) {
      return location.pathname === ROUTES.HOME;
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-bg-deep flex">
      {/* Desktop Sidebar */}
      {isDesktop && (
        <aside
          className={`fixed left-0 top-0 h-full bg-bg-card border-r border-purple-500/20 transition-all duration-300 z-40 ${
            sidebarCollapsed ? 'w-20' : 'w-64'
          }`}
        >
          <div className="flex flex-col h-full">
            {/* Sidebar Header */}
            <div className="p-4 border-b border-purple-500/20 flex items-center justify-between">
              {!sidebarCollapsed && (
                <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                  BitNexus
                </h1>
              )}
              <button
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                className="p-2 hover:bg-gray-800/50 rounded-lg transition-all"
              >
                <ChevronLeft
                  className={`w-5 h-5 text-gray-400 transition-transform ${
                    sidebarCollapsed ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            {/* Navigation Items */}
            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
              {navItems.map((item) => {
                const active = isActive(item.path);
                return (
                  <button
                    key={item.path}
                    onClick={() => navigate(item.path)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                      active
                        ? 'bg-purple-500/20 border border-purple-500/50 text-purple-400'
                        : 'text-gray-400 hover:bg-gray-800/50 hover:text-cyan-400'
                    } ${sidebarCollapsed ? 'justify-center' : ''}`}
                    title={sidebarCollapsed ? item.label : undefined}
                  >
                    {item.icon}
                    {!sidebarCollapsed && (
                      <span className="font-medium">{item.label}</span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Sidebar Footer - User Info */}
            {!sidebarCollapsed && user && (
              <div className="p-4 border-t border-purple-500/20">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-purple-500/20 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-purple-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-medium truncate">{user.name || user.email}</p>
                    {currentTenant && (
                      <p className="text-gray-400 text-sm truncate">{currentTenant.name}</p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </aside>
      )}

      {/* Main Content Area */}
      <div
        className={`flex-1 transition-all duration-300 ${
          isDesktop ? (sidebarCollapsed ? 'ml-20' : 'ml-64') : ''
        }`}
      >
        {/* Top Bar (Desktop) */}
        {isDesktop && (
          <header className="sticky top-0 z-30 bg-bg-card/80 backdrop-blur-xl border-b border-purple-500/20 px-6 py-4">
            <div className="flex items-center justify-between">
              {/* Left: Search */}
              <div className="flex-1 max-w-md">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="w-full bg-gray-800/50 border border-cyan-500/30 rounded-xl pl-10 pr-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  />
                </div>
              </div>

              {/* Right: Tenant Selector, NXC Balance, Notifications, User Menu */}
              <div className="flex items-center gap-4">
                {/* Tenant Selector */}
                <TenantSelector variant="dropdown" showLabel={false} />

                {/* NXC Balance */}
                <div className="bg-gradient-to-r from-purple-600/20 to-purple-500/20 border border-purple-500/30 rounded-xl px-4 py-2">
                  <div className="flex items-center gap-2">
                    <Wallet className="w-4 h-4 text-purple-400" />
                    <span className="text-purple-400 font-semibold">
                      {formatCurrency(nxcBalance, 'NXC')}
                    </span>
                  </div>
                </div>

                {/* Notifications */}
                <button className="relative p-2 hover:bg-gray-800/50 rounded-lg transition-all">
                  <Bell className="w-5 h-5 text-gray-400" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>

                {/* User Menu */}
                <button
                  onClick={() => navigate(ROUTES.PROFILE)}
                  className="flex items-center gap-2 p-2 hover:bg-gray-800/50 rounded-lg transition-all"
                >
                  <div className="w-8 h-8 bg-purple-500/20 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-purple-400" />
                  </div>
                </button>
              </div>
            </div>
          </header>
        )}

        {/* Mobile Top Bar */}
        {!isDesktop && (
          <header className="sticky top-0 z-30 bg-bg-card/80 backdrop-blur-xl border-b border-purple-500/20 px-4 py-3">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                className="p-2 hover:bg-gray-800/50 rounded-lg"
              >
                <Menu className="w-6 h-6 text-gray-400" />
              </button>

              <h1 className="text-lg font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                BitNexus
              </h1>

              <div className="flex items-center gap-2">
                {/* NXC Balance (Mobile) */}
                <div className="bg-gradient-to-r from-purple-600/20 to-purple-500/20 border border-purple-500/30 rounded-lg px-3 py-1.5">
                  <div className="flex items-center gap-1.5">
                    <Wallet className="w-3.5 h-3.5 text-purple-400" />
                    <span className="text-purple-400 font-semibold text-sm">
                      {formatCurrency(nxcBalance, 'NXC')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </header>
        )}

        {/* Mobile Menu Drawer */}
        {!isDesktop && showMobileMenu && (
          <>
            <div
              className="fixed inset-0 bg-black/50 z-40"
              onClick={() => setShowMobileMenu(false)}
            />
            <div className="fixed left-0 top-0 h-full w-64 bg-bg-card border-r border-purple-500/20 z-50 overflow-y-auto">
              <div className="p-4 border-b border-purple-500/20 flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">Menu</h2>
                <button
                  onClick={() => setShowMobileMenu(false)}
                  className="p-2 hover:bg-gray-800/50 rounded-lg"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>
              <nav className="p-4 space-y-2">
                {navItems.map((item) => {
                  const active = isActive(item.path);
                  return (
                    <button
                      key={item.path}
                      onClick={() => {
                        navigate(item.path);
                        setShowMobileMenu(false);
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                        active
                          ? 'bg-purple-500/20 border border-purple-500/50 text-purple-400'
                          : 'text-gray-400 hover:bg-gray-800/50 hover:text-cyan-400'
                      }`}
                    >
                      {item.icon}
                      <span className="font-medium">{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </>
        )}

        {/* Page Content */}
        <main className={`${!isDesktop ? 'pb-20' : ''}`}>
          <Outlet />
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      {!isDesktop && (
        <nav className="fixed bottom-0 left-0 right-0 bg-bg-card border-t border-purple-500/20 z-30">
          <div className="flex justify-around py-2">
            {mobileCoreTabs.map((tab) => {
              const active = isActive(tab.path);
              return (
                <button
                  key={tab.path}
                  onClick={() => navigate(tab.path)}
                  className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all ${
                    active
                      ? 'text-purple-400'
                      : 'text-gray-400'
                  }`}
                >
                  {tab.icon}
                  <span className="text-xs font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}
