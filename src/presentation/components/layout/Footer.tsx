"use client";

import React from "react";
import { FOOTER_SECTIONS } from "@/infrastructure/config/navigation";
import { AXIVARE_BRAND } from "@/infrastructure/config/branding";
import { Cpu, ShieldCheck, Lock, Globe, ArrowUpRight } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 bg-axivare-bg border-t border-axivare-border pt-16 pb-12 overflow-hidden">
      {/* Background radial glow accent */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-64 bg-radial-glow opacity-30 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-axivare-border/60">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-axivare-primary to-axivare-accent p-[1px]">
                <div className="w-full h-full rounded-[11px] bg-axivare-bg flex items-center justify-center">
                  <Cpu className="w-5 h-5 text-axivare-accent" />
                </div>
              </div>
              <span className="text-2xl font-extrabold tracking-wider text-white">
                AXIVARE
              </span>
            </div>
            <p className="text-sm text-axivare-textSecondary max-w-sm leading-relaxed">
              {AXIVARE_BRAND.brandMessage} Building enterprise-grade artificial intelligence, resilient cloud microservices, and modern SaaS software architectures.
            </p>
            <div className="flex items-center gap-4 text-xs text-axivare-muted pt-2">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-axivare-success" /> SOC2 Type II Certified
              </span>
              <span className="flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-axivare-accent" /> HIPAA Ready
              </span>
              <span className="flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-blue-400" /> Global Delivery
              </span>
            </div>
          </div>

          {/* Dynamic Footer Sections */}
          {FOOTER_SECTIONS.map((section) => (
            <div key={section.title} className="space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-widest text-white font-semibold">
                {section.title}
              </h4>
              <ul className="space-y-2 text-sm">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-axivare-textSecondary hover:text-axivare-accent transition-colors flex items-center gap-1 group text-xs sm:text-sm"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-axivare-accent" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Legal & Security Copyright Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-axivare-muted">
          <p>© {new Date().getFullYear()} {AXIVARE_BRAND.legalName} All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Security Architecture</a>
            <a href="#" className="hover:text-white transition-colors">SaaS Status</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
