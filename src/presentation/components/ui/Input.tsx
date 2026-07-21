"use client";

import React, { forwardRef } from "react";
import { clsx } from "clsx";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, className, id, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label htmlFor={inputId} className="block text-xs font-semibold text-axivare-textSecondary tracking-wide uppercase">
            {label}
          </label>
        )}
        <input
          id={inputId}
          ref={ref}
          className={clsx(
            "w-full px-4 py-3 rounded-xl bg-axivare-surface/70 border text-white text-sm placeholder-axivare-muted/60 transition-all focus:outline-none focus:ring-2 focus:ring-axivare-primary/50 focus:border-axivare-primary/80 backdrop-blur-md",
            error ? "border-axivare-danger" : "border-axivare-border hover:border-axivare-border/80",
            className
          )}
          {...props}
        />
        {error && <p className="text-xs text-axivare-danger mt-1">{error}</p>}
        {!error && helperText && <p className="text-xs text-axivare-muted mt-1">{helperText}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";
