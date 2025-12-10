"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { OnboardingModal } from "@/components/onboarding/OnboardingModal";
import { useAuth } from "@/hooks/useAuth";

export default function OnboardingPage() {
  const [showModal, setShowModal] = useState(false);
  const { isAuthenticated, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (!isAuthenticated) {
        router.push("/login");
      } else {
        // Check if user has already completed onboarding
        const onboardingData = localStorage.getItem("onboardingData");
        if (onboardingData) {
          const data = JSON.parse(onboardingData);
          if (data.hasSpotifyPremium) {
            router.push("/dashboard");
          } else {
            router.push("/restricted");
          }
        } else {
          setShowModal(true);
        }
      }
    }
  }, [isAuthenticated, loading, router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <OnboardingModal isOpen={showModal} onClose={() => {}} />
    </div>
  );
}

