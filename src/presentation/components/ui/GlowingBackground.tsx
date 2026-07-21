"use client";

import React from "react";

export const GlowingBackground: React.FC = () => {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
      {/* Radial Blue Glow Top */}
      <div className="absolute -top-[200px] left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-radial-glow opacity-70 blur-3xl pointer-events-none" />

      {/* Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.8) 1px, transparent 0)`,
          backgroundSize: '32px 32px'
        }}
      />

      {/* Secondary Cyan Glow Bottom Right */}
      <div className="absolute top-[45%] right-0 w-[500px] h-[500px] bg-axivare-accent/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Tertiary Blue Glow Left */}
      <div className="absolute top-[80%] -left-32 w-[600px] h-[600px] bg-axivare-primary/10 rounded-full blur-[140px] pointer-events-none" />
    </div>
  );
};
