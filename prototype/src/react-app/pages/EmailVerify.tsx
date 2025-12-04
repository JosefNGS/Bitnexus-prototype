// Email Verification Page

import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { Mail, CheckCircle, Loader2, ArrowLeft, RefreshCw } from "lucide-react";
import { useAuth } from "@/react-app/services/auth";
import { ROUTES } from "@/react-app/constants";
import { LoadingSpinner } from "@/react-app/components/LoadingSpinner";

export default function EmailVerifyPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user, requestEmailVerification, verifyEmail } = useAuth();
  
  const token = searchParams.get('token');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isVerifying, setIsVerifying] = useState(!!token);
  const [isVerified, setIsVerified] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  // Auto-verify if token is present
  useEffect(() => {
    if (token && !isVerified) {
      handleVerifyEmail(token);
    }
  }, [token]);

  const handleRequestVerification = async () => {
    setError(null);
    setIsLoading(true);

    try {
      await requestEmailVerification();
      setMessage('Verification email has been sent. Please check your inbox.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send verification email. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyEmail = async (verifyToken: string) => {
    setError(null);
    setIsVerifying(true);

    try {
      await verifyEmail({ token: verifyToken });
      setIsVerified(true);
      setMessage('Your email has been verified successfully!');
      
      // Redirect to dashboard after 2 seconds
      setTimeout(() => {
        navigate(ROUTES.DASHBOARD);
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to verify email. The token may be invalid or expired.');
      setIsVerifying(false);
    }
  };

  if (isVerifying && !isVerified) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-bg-deep">
        <div className="text-center">
          <LoadingSpinner size="lg" />
          <p className="text-cyan-400 mt-4">Verifying your email...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-deep flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Email Verification
          </h1>
          <p className="text-gray-400">Verify your email address</p>
        </div>

        {/* Card */}
        <div className="bg-bg-card rounded-2xl p-8 border border-purple-500/20 shadow-xl">
          {/* Success State */}
          {isVerified && (
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <CheckCircle className="w-16 h-16 text-green-500" />
              </div>
              <h2 className="text-2xl font-bold text-white">Email Verified!</h2>
              <p className="text-gray-400">Your email has been verified successfully. Redirecting to dashboard...</p>
            </div>
          )}

          {/* Verification Request */}
          {!isVerified && (
            <div className="space-y-4">
              <div className="flex justify-center mb-4">
                <Mail className="w-16 h-16 text-cyan-400" />
              </div>

              <p className="text-gray-400 text-center">
                {user?.emailVerified 
                  ? 'Your email is already verified.'
                  : 'Please verify your email address to continue. Check your inbox for a verification link.'}
              </p>

              {message && (
                <div className="p-3 bg-green-500/20 border border-green-500/30 rounded-xl text-green-400 text-sm">
                  {message}
                </div>
              )}

              {error && (
                <div className="p-3 bg-red-500/20 border border-red-500/30 rounded-xl text-red-400 text-sm">
                  {error}
                </div>
              )}

              {!user?.emailVerified && (
                <button
                  onClick={handleRequestVerification}
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <RefreshCw className="w-5 h-5" />
                      <span>Resend Verification Email</span>
                    </>
                  )}
                </button>
              )}

              <button
                onClick={() => navigate(ROUTES.DASHBOARD)}
                className="w-full flex items-center justify-center gap-2 text-cyan-400 hover:text-cyan-300 font-medium"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Dashboard</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}



