"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { OnboardingModal } from "@/components/onboarding/OnboardingModal";
import { useAuth } from "@/hooks/useAuth";

export default function OnboardingPage() {
  const [showModal, setShowModal] = useState(false);
  const { isAuthenticated, loading, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (!isAuthenticated) {
        router.push("/login");
      } else {
        // Check if user has already completed onboarding (via DB check from useAuth/me)
        if (user?.hasCompletedOnboarding) {
          router.push("/dashboard");
        } else {
          setShowModal(true);
        }
      }
    }
  }, [isAuthenticated, loading, router, user]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <OnboardingModal isOpen={showModal} onClose={() => { }} />
    </div>
  );
}

