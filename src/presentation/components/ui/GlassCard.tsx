"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  variant?: "default" | "glow" | "interactive" | "border-blue";
  className?: string;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  variant = "default",
  className,
  ...props
}) => {
  const baseStyles = "relative rounded-2xl bg-axivare-card/70 backdrop-blur-xl border border-axivare-border p-6 transition-all duration-300 shadow-glass overflow-hidden";

  const variantStyles = {
    default: "hover:border-axivare-border/80",
    glow: "border-axivare-primary/30 shadow-blue-glow bg-gradient-to-b from-axivare-surface/80 to-axivare-card/90",
    interactive: "hover:border-axivare-primary/50 hover:-translate-y-1 hover:shadow-blue-glow cursor-pointer",
    "border-blue": "border-axivare-primary/40 bg-axivare-surface/60",
  };

  return (
    <motion.div
      className={twMerge(clsx(baseStyles, variantStyles[variant], className))}
      {...props}
    >
      {/* Subtle glass reflection overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};
