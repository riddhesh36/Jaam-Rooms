"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/hooks/useAuth";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isAuthenticated, loading } = useAuth();
  const redirect = searchParams.get("redirect");

  useEffect(() => {
    if (!loading && isAuthenticated) {
      // Check if user has completed onboarding
      const onboardingData = localStorage.getItem("onboardingData");
      if (onboardingData) {
        const data = JSON.parse(onboardingData);
        if (redirect) {
          router.push(redirect);
        } else if (data.hasSpotifyPremium) {
          router.push("/dashboard");
        } else {
          router.push("/restricted");
        }
      } else {
        router.push("/onboarding");
      }
    }
  }, [isAuthenticated, loading, redirect, router]);

  const handleLogin = () => {
    // Use window.location to ensure full redirect to Kinde
    window.location.href = "/api/auth/login";
  };

  if (loading || isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-body text-gray-400">Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-650 px-4">
      <div className="max-w-md w-full bg-gray-200 rounded-card shadow-04 p-8">
        <h1 className="text-h2 font-semibold text-gray-950 mb-2">
          Welcome to Jam Rooms
        </h1>
        <p className="text-body text-gray-400 mb-8">
          Sign in with Spotify to start jamming together
        </p>
        <Button onClick={handleLogin} variant="primary" className="w-full bg-accent-primary text-black hover:bg-accent-primary/90 font-bold border-none">
          Login with Spotify
        </Button>
      </div>
    </div>
  );
}
