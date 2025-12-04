import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { useAuth } from "@/react-app/services/auth";
import { ROUTES } from "@/react-app/constants";
import { AlertCircle } from "lucide-react";

export default function AuthCallbackPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { exchangeCodeForSessionToken } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleCallback = async () => {
      setIsLoading(true);
      setError(null);

      try {
        // Check for error from OAuth provider
        const errorParam = searchParams.get('error');
        const errorDescription = searchParams.get('error_description');
        
        if (errorParam) {
          throw new Error(errorDescription || `OAuth error: ${errorParam}`);
        }

        // Verify we have the required parameters
        const code = searchParams.get('code');
        const state = searchParams.get('state');

        if (!code) {
          throw new Error('No authorization code received from OAuth provider');
        }

        // Exchange code for session token
        await exchangeCodeForSessionToken();
        
        // Extract tenant from state if available
        let redirectPath = ROUTES.DASHBOARD;
        if (state) {
          try {
            const stateData = JSON.parse(atob(state));
            // Could use tenantId from state for redirect if needed
          } catch (e) {
            // State parsing failed, use default redirect
          }
        }

        navigate(redirectPath, { replace: true });
      } catch (err) {
        console.error("OAuth authentication failed:", err);
        const errorMessage = err instanceof Error ? err.message : "Authentication failed. Please try again.";
        setError(errorMessage);
        
        // Redirect to login after showing error
        setTimeout(() => {
          navigate(ROUTES.LOGIN, { replace: true });
        }, 3000);
      } finally {
        setIsLoading(false);
      }
    };

    handleCallback();
  }, [exchangeCodeForSessionToken, navigate, searchParams]);



  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-[#0a0e1a] via-[#0d1520] to-[#0a0e1a]">
      <div className="text-center max-w-md w-full px-4">
        {isLoading ? (
          <>
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-cyan-500 border-t-transparent mb-4"></div>
            <p className="text-cyan-400 text-lg">Establishing secure connection...</p>
            <p className="text-gray-400 text-sm mt-2">Completing OAuth authentication</p>
          </>
        ) : error ? (
          <div className="bg-bg-card rounded-2xl p-8 border border-red-500/20">
            <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-white mb-2">Authentication Failed</h2>
            <p className="text-red-400 mb-4">{error}</p>
            <p className="text-gray-400 text-sm">Redirecting to login page...</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}

