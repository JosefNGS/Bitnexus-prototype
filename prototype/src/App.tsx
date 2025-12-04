import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router";

import { AuthProvider, useAuth } from "@/react-app/services/auth";
import { TenantProvider } from "@/react-app/contexts/TenantContext";
import { ErrorBoundary } from "@/react-app/components/ErrorBoundary";

import LoginPage from "@/react-app/pages/Login";
import RegisterPage from "@/react-app/pages/Register";
import PasswordResetPage from "@/react-app/pages/PasswordReset";
import EmailVerifyPage from "@/react-app/pages/EmailVerify";
import AuthCallbackPage from "@/react-app/pages/AuthCallback";

import GlobalArenaPage from "@/react-app/pages/GlobalArena";

import DashboardPage from "@/react-app/pages/Dashboard";

import CreatorCommandPage from "@/react-app/pages/CreatorCommand";

import MarketplacePage from "@/react-app/pages/Marketplace";

import AlliancePage from "@/react-app/pages/Alliance";

import AffiliateManagerPage from "@/react-app/pages/AffiliateManager";

import AcademyPage from "@/react-app/pages/Academy";

import AllianceForumPage from "@/react-app/pages/AllianceForum";

import FriendsPage from "@/react-app/pages/Friends";

import SecureCommsPage from "@/react-app/pages/SecureComms";

import ProfilePage from "@/react-app/pages/Profile";

import UserProfilePage from "@/react-app/pages/UserProfile";

import MainLayout from "@/react-app/components/MainLayout";



function ProtectedRoute({ children }: { children: React.ReactNode }) {

  const { user, isPending } = useAuth();



  if (isPending) {

    return (

      <div className="flex items-center justify-center min-h-screen bg-[#0a0e1a]">

        <div className="text-cyan-400">Loading...</div>

      </div>

    );

  }



  if (!user) {

    return <Navigate to="/login" replace />;

  }



  return <>{children}</>;

}



function AppRoutes() {

  const { user, isPending } = useAuth();



  if (isPending) {

    return (

      <div className="flex items-center justify-center min-h-screen bg-[#0a0e1a]">

        <div className="text-cyan-400">Loading...</div>

      </div>

    );

  }



  return (

    <Routes>

      <Route path="/login" element={!user ? <LoginPage /> : <Navigate to="/" replace />} />
      <Route path="/register" element={!user ? <RegisterPage /> : <Navigate to="/" replace />} />
      <Route path="/password-reset" element={<PasswordResetPage />} />
      <Route path="/email-verify" element={<EmailVerifyPage />} />
      <Route path="/auth/callback" element={<AuthCallbackPage />} />

      

      <Route path="/profile/:userId" element={

        <ProtectedRoute>

          <UserProfilePage />

        </ProtectedRoute>

      } />



      <Route path="/" element={

        <ProtectedRoute>

          <MainLayout />

        </ProtectedRoute>

      }>

        <Route index element={<GlobalArenaPage />} />

        <Route path="dashboard" element={<DashboardPage />} />

        <Route path="creator" element={<CreatorCommandPage />} />

        <Route path="marketplace" element={<MarketplacePage />} />

        <Route path="alliance" element={<AlliancePage />} />

        <Route path="affiliate" element={<AffiliateManagerPage />} />

        <Route path="academy" element={<AcademyPage />} />

        <Route path="forum" element={<AllianceForumPage />} />

        <Route path="friends" element={<FriendsPage />} />

        <Route path="comms" element={<SecureCommsPage />} />

        <Route path="profile" element={<ProfilePage />} />

      </Route>

    </Routes>

  );

}



export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <TenantProvider>
          <Router>
            <AppRoutes />
          </Router>
        </TenantProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}

