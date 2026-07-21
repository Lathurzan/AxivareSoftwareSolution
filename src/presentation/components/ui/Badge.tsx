"use client";

import React from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "blue" | "accent" | "success" | "warning" | "muted" | "outline";
  size?: "sm" | "md";
  className?: string;
  onClick?: () => void;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "blue",
  size = "sm",
  className,
  onClick,
}) => {
  const baseStyles = "inline-flex items-center gap-1.5 font-medium rounded-full backdrop-blur-md border transition-colors";

  const sizeStyles = {
    sm: "px-2.5 py-0.5 text-xs",
    md: "px-3.5 py-1 text-sm",
  };

  const variantStyles = {
    blue: "bg-axivare-primary/15 border-axivare-primary/30 text-blue-300",
    accent: "bg-axivare-accent/15 border-axivare-accent/30 text-sky-300",
    success: "bg-axivare-success/15 border-axivare-success/30 text-emerald-300",
    warning: "bg-axivare-warning/15 border-axivare-warning/30 text-amber-300",
    muted: "bg-axivare-surface border-axivare-border text-axivare-muted",
    outline: "bg-transparent border-axivare-border text-axivare-textSecondary",
  };

  return (
    <span onClick={onClick} className={twMerge(clsx(baseStyles, sizeStyles[size], variantStyles[variant], className))}>
      {children}
    </span>
  );
};
