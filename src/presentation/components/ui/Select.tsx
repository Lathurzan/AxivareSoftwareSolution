"use client";

import React, { forwardRef } from "react";
import { clsx } from "clsx";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
  error?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, options, error, className, id, ...props }, ref) => {
    const selectId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label htmlFor={selectId} className="block text-xs font-semibold text-axivare-textSecondary tracking-wide uppercase">
            {label}
          </label>
        )}
        <select
          id={selectId}
          ref={ref}
          className={clsx(
            "w-full px-4 py-3 rounded-xl bg-axivare-surface/70 border text-white text-sm transition-all focus:outline-none focus:ring-2 focus:ring-axivare-primary/50 focus:border-axivare-primary/80 backdrop-blur-md appearance-none cursor-pointer",
            error ? "border-axivare-danger" : "border-axivare-border hover:border-axivare-border/80",
            className
          )}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-axivare-card text-white">
              {opt.label}
            </option>
          ))}
        </select>
        {error && <p className="text-xs text-axivare-danger mt-1">{error}</p>}
      </div>
    );
  }
);

Select.displayName = "Select";
