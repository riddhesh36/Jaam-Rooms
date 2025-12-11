"use client";

import React from "react";
import { Input } from "@/components/ui/Input";
import { motion } from "framer-motion";

interface NicknameStepProps {
  value: string;
  onChange: (value: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export const NicknameStep: React.FC<NicknameStepProps> = ({
  value,
  onChange,
  onNext,
  onBack,
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) {
      onNext();
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <div>
        <h2 className="text-h2 font-semibold text-gray-200 mb-2">
          What should we call you in the Jam rooms?
        </h2>
        <p className="text-body text-gray-400 mb-6">
          This is how other users will see you
        </p>
        <Input
          className="text-gray-200 border-[#1E1E1E]"
          type="text"
          placeholder="Enter your nickname"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoFocus
          required
        />
      </div>
      <div className="flex justify-between">
        <button
          type="button"
          onClick={onBack}
          className="px-6 py-3 bg-gray-200 text-gray-950 rounded-lg font-medium hover:bg-gray-300 transition-colors"
        >
          ← Back
        </button>
        <button
          type="submit"
          disabled={!value.trim()}
          className=" bg-accent-primary px-6 py-3 text-white rounded-lg font-medium hover:bg-accent-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next →
        </button>
      </div>
    </motion.form>
  );
};

