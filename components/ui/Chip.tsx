import React from "react";
import { cn, getGenreColor } from "@/lib/utils";
import { Genre, Mood } from "@/lib/constants";

interface ChipProps {
  label: Genre | Mood | string;
  variant?: "genre" | "mood" | "default";
  className?: string;
}

export const Chip: React.FC<ChipProps> = ({
  label,
  variant = "default",
  className,
}) => {
  const baseStyles = "px-3 py-1 rounded-full text-xs font-medium";

  const getVariantStyles = () => {
    if (variant === "genre") {
      const color = getGenreColor(label);
      return {
        backgroundColor: `${color}20`,
        color: color,
        borderColor: color,
      };
    }
    if (variant === "mood") {
      return "bg-gray-200 text-gray-900 border border-gray-300";
    }
    return "bg-gray-200 text-gray-900 border border-gray-300";
  };

  return (
    <span
      className={cn(baseStyles, "border", className)}
      style={variant === "genre" ? getVariantStyles() : undefined}
    >
      {label}
    </span>
  );
};

