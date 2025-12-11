"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Modal } from "@/components/ui/Modal";
import { NameStep } from "./NameStep";
import { NicknameStep } from "./NicknameStep";
import { SpotifyTierStep } from "./SpotifyTierStep";
import { OnboardingData } from "@/types";

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  isOpen,
  onClose,
}) => {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [data, setData] = useState<OnboardingData>({
    name: "",
    nickname: "",
    hasSpotifyPremium: false,
  });

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleComplete = async () => {
    // Save to Database
    try {
      await fetch("/api/user/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nickname: data.nickname,
          name: data.name
        }),
      });
    } catch (error) {
      console.error("Failed to save nickname", error);
    }

    // Store onboarding data (local backup)
    localStorage.setItem("onboardingData", JSON.stringify(data));

    if (data.hasSpotifyPremium) {
      router.push("/dashboard");
    } else {
      router.push("/restricted");
    }
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} className="max-w-lg">
      <div className="mb-6">
        <div className="flex gap-2 mb-4">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-2 flex-1 rounded-full ${s <= step ? "bg-gray-950" : "bg-gray-200"
                }`}
            />
          ))}
        </div>
      </div>

      {step === 1 && (
        <NameStep
          value={data.name}
          onChange={(value) => setData({ ...data, name: value })}
          onNext={handleNext}
        />
      )}

      {step === 2 && (
        <NicknameStep
          value={data.nickname}
          onChange={(value) => setData({ ...data, nickname: value })}
          onNext={handleNext}
          onBack={handleBack}
        />
      )}

      {step === 3 && (
        <SpotifyTierStep
          value={data.hasSpotifyPremium ? true : null}
          onChange={(value) => setData({ ...data, hasSpotifyPremium: value })}
          onBack={handleBack}
          onSubmit={handleComplete}
        />
      )}
    </Modal>
  );
};

