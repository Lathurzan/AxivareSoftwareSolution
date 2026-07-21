"use client";

import React from "react";
import { motion } from "framer-motion";
import { clsx } from "clsx";

export interface TabItem {
  id: string;
  label: string;
  count?: number;
}

interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (id: string) => void;
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({ tabs, activeTab, onChange, className }) => {
  return (
    <div className={clsx("flex items-center gap-1.5 p-1.5 rounded-xl bg-axivare-surface/80 border border-axivare-border backdrop-blur-md overflow-x-auto custom-scrollbar", className)}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={clsx(
              "relative px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap focus:outline-none select-none",
              isActive ? "text-white" : "text-axivare-muted hover:text-axivare-textSecondary"
            )}
          >
            {isActive && (
              <motion.div
                layoutId="activeTabBackground"
                className="absolute inset-0 rounded-lg bg-axivare-primary/20 border border-axivare-primary/40"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              {tab.label}
              {tab.count !== undefined && (
                <span className={clsx("px-1.5 py-0.2 rounded-full text-xs font-semibold", isActive ? "bg-axivare-primary text-white" : "bg-axivare-border text-axivare-muted")}>
                  {tab.count}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
};
