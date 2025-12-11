"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";

interface SpotifyTierStepProps {
  value: boolean | null;
  onChange: (value: boolean) => void;
  onBack: () => void;
  onSubmit: () => void;
}

export const SpotifyTierStep: React.FC<SpotifyTierStepProps> = ({
  value,
  onChange,
  onBack,
  onSubmit,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-h2 font-semibold text-accent-primary mb-2">
          Do you have Spotify Premium?
        </h2>
        <p className="text-body text-gray-400 mb-6">
          Premium is required to join real-time Jam sessions
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => onChange(true)}
          className={`p-6 rounded-lg border-2 transition-all ${value === true
            ? "border-gray-950 bg-gray-50"
            : "border-gray-200 hover:border-gray-300"
            }`}
        >
          <div className="text-2xl text-gray-200 mb-2">✓</div>
          <div className="font-medium text-gray-200">Yes</div>
        </button>
        <button
          onClick={() => onChange(false)}
          className={`p-6 rounded-lg border-2 transition-all ${value === false
            ? "border-gray-950 bg-gray-50"
            : "border-gray-200 hover:border-gray-300"
            }`}
        >
          <div className="text-2xl text-gray-200 mb-2">✗</div>
          <div className="font-medium text-gray-400">No</div>
        </button>
      </div>

      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="px-6 py-3 bg-gray-200 text-gray-950 rounded-lg font-medium hover:bg-gray-300 transition-colors"
        >
          ← Back
        </button>
        <Button
          onClick={onSubmit}
          disabled={value === null}
          variant="primary"
          className="bg-accent-primary px-6 py-3 text-white rounded-lg font-medium hover:bg-accent-primary/90 transition-colors"
        >
          Complete Setup
        </Button>
      </div>
    </motion.div>
  );
};

