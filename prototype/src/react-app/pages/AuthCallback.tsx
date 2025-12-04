import { useEffect } from "react";

import { useNavigate } from "react-router";

import { useAuth } from "@/react-app/services/auth";



export default function AuthCallbackPage() {

  const navigate = useNavigate();

  const { exchangeCodeForSessionToken } = useAuth();



  useEffect(() => {

    const handleCallback = async () => {

      try {

        await exchangeCodeForSessionToken();

        navigate("/", { replace: true });

      } catch (error) {

        console.error("Authentication failed:", error);

        navigate("/login", { replace: true });

      }

    };



    handleCallback();

  }, [exchangeCodeForSessionToken, navigate]);



  return (

    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-[#0a0e1a] via-[#0d1520] to-[#0a0e1a]">

      <div className="text-center">

        <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-cyan-500 border-t-transparent mb-4"></div>

        <p className="text-cyan-400 text-lg">Establishing secure connection...</p>

      </div>

    </div>

  );

}

