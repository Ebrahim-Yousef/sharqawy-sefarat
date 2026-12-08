import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "red" | "blue" | "gold" | "neutral";
  size?: "sm" | "md";
  className?: string;
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "gold",
  size = "md",
  className = "",
  icon,
}) => {
  const baseStyles = "inline-flex items-center font-semibold rounded-full tracking-wide";

  const sizeStyles = {
    sm: "px-2.5 py-0.5 text-xs gap-1",
    md: "px-3.5 py-1 text-xs sm:text-sm gap-1.5",
  };

  const variantStyles = {
    gold: "bg-amber-500/10 text-amber-400 border border-amber-500/30",
    red: "bg-brand-red/15 text-red-400 border border-brand-red/30",
    blue: "bg-brand-blue-light/15 text-blue-400 border border-brand-blue-light/30",
    neutral: "bg-dark-card text-gray-300 border border-dark-border",
  };

  return (
    <span className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}>
      {icon}
      {children}
    </span>
  );
};
