"use client";

import React from "react";
import { Input } from "@/components/ui/Input";
import { motion } from "framer-motion";

interface NameStepProps {
  value: string;
  onChange: (value: string) => void;
  onNext: () => void;
}

export const NameStep: React.FC<NameStepProps> = ({
  value,
  onChange,
  onNext,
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
        <h2 className="text-h2 font-semibold text-gray-600 mb-2">
          What's your name?
        </h2>
        <p className="text-body text-gray-400 mb-6">
          We'd love to know what to call you
        </p>
        <Input
          className="text-gray-600 border-[#1E1E1E]"
          type="text"
          placeholder="Enter your name"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoFocus
          required
        />
      </div>
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={!value.trim()}
          className="px-6 py-3 bg-gray-600 text-white rounded-lg font-medium hover:bg-gray-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next →
        </button>
      </div>
    </motion.form>
  );
};

