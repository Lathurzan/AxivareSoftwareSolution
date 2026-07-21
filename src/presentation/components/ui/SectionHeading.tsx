"use client";

import React from "react";
import { Badge } from "./Badge";
import { motion } from "framer-motion";

interface SectionHeadingProps {
  pillText: string;
  title: string;
  gradientText?: string;
  description?: string;
  align?: "left" | "center";
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  pillText,
  title,
  gradientText,
  description,
  align = "center",
}) => {
  return (
    <div className={`max-w-3xl mb-12 ${align === "center" ? "mx-auto text-center" : "text-left"}`}>
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <Badge variant="blue" size="md" className="mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-axivare-accent animate-pulse" />
          {pillText}
        </Badge>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
          {title}{" "}
          {gradientText && (
            <span className="bg-gradient-to-r from-axivare-primary via-axivare-accent to-blue-300 bg-clip-text text-transparent">
              {gradientText}
            </span>
          )}
        </h2>
        {description && (
          <p className="mt-4 text-base sm:text-lg text-axivare-textSecondary leading-relaxed">
            {description}
          </p>
        )}
      </motion.div>
    </div>
  );
};
