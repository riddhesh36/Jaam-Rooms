"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hover?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  hover = false,
  ...props
}) => {
  const baseStyles =
    "bg-gray-50 rounded-card shadow-04 border border-gray-200 transition-all duration-200";

  if (hover) {
    return (
      <motion.div
        whileHover={{ y: -4, boxShadow: "0 8px 24px rgba(0, 0, 0, 0.12)" }}
        className={cn(baseStyles, className)}
        {...props}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className={cn(baseStyles, className)} {...props}>
      {children}
    </div>
  );
};

