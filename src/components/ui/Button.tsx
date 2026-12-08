import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "gold";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
  asChild?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  children,
  className = "",
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center font-medium transition-all duration-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-bg disabled:opacity-50 disabled:cursor-not-allowed";

  const sizeStyles = {
    sm: "px-3 py-1.5 text-xs sm:text-sm gap-1.5",
    md: "px-5 py-2.5 text-sm sm:text-base gap-2",
    lg: "px-7 py-3.5 text-base sm:text-lg font-bold gap-2.5 shadow-lg",
  };

  const variantStyles = {
    primary:
      "bg-brand-red hover:bg-brand-red-dark text-white shadow-brand-red/30 focus:ring-brand-red",
    secondary:
      "bg-brand-blue hover:bg-brand-blue-dark text-white shadow-brand-blue/30 focus:ring-brand-blue",
    outline:
      "border border-dark-border hover:border-brand-gold hover:text-brand-gold text-gray-200 bg-dark-surface/60 backdrop-blur-sm focus:ring-brand-gold",
    gold:
      "bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-dark-bg font-extrabold shadow-amber-500/30 focus:ring-yellow-400",
  };

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
