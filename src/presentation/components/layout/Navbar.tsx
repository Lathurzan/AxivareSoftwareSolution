"use client";

import React, { useState, useEffect } from "react";
import { NAV_ITEMS } from "@/infrastructure/config/navigation";
import { AXIVARE_BRAND } from "@/infrastructure/config/branding";
import { Button } from "@/presentation/components/ui/Button";
import { Badge } from "@/presentation/components/ui/Badge";
import { Menu, X, Sparkles, Cpu, ChevronRight } from "lucide-react";

interface NavbarProps {
  onOpenEstimator: () => void;
  onOpenContact: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenEstimator, onOpenContact }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-axivare-bg/85 backdrop-blur-xl border-b border-axivare-border/80 shadow-glass py-3.5"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group focus:outline-none">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-axivare-primary to-axivare-accent p-[1px] shadow-blue-glow group-hover:scale-105 transition-transform">
              <div className="w-full h-full rounded-[11px] bg-axivare-bg flex items-center justify-center">
                <Cpu className="w-5 h-5 text-axivare-accent group-hover:rotate-12 transition-transform" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-extrabold tracking-wider text-white">
                  AXIVARE
                </span>
                <span className="w-2 h-2 rounded-full bg-axivare-accent animate-pulse" />
              </div>
              <span className="text-[10px] uppercase font-mono tracking-widest text-axivare-muted block -mt-1">
                AI Solutions
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-axivare-surface/60 border border-axivare-border/60 p-1.5 rounded-full backdrop-blur-md">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="px-4 py-1.5 text-xs font-medium text-axivare-textSecondary hover:text-white rounded-full hover:bg-axivare-card/80 transition-colors flex items-center gap-1.5"
              >
                {item.label}
                {item.badge && (
                  <Badge variant="blue" size="sm" className="px-1.5 py-0 text-[10px]">
                    {item.badge}
                  </Badge>
                )}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={onOpenEstimator}
              leftIcon={<Sparkles className="w-3.5 h-3.5 text-axivare-accent" />}
            >
              AI Estimator
            </Button>
            <Button
              variant="glow"
              size="sm"
              onClick={onOpenContact}
              rightIcon={<ChevronRight className="w-3.5 h-3.5" />}
            >
              Get Quotation
            </Button>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-xl bg-axivare-surface border border-axivare-border text-axivare-textSecondary hover:text-white"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-axivare-card border-b border-axivare-border px-6 py-6 space-y-4 shadow-glass animate-in fade-in slide-in-from-top-4">
          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-2.5 px-4 rounded-xl text-sm font-medium text-axivare-textSecondary hover:text-white hover:bg-axivare-surface flex items-center justify-between"
              >
                <span>{item.label}</span>
                {item.badge && <Badge variant="blue">{item.badge}</Badge>}
              </a>
            ))}
          </div>
          <div className="pt-4 border-t border-axivare-border flex flex-col gap-3">
            <Button
              variant="outline"
              size="md"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenEstimator();
              }}
              leftIcon={<Sparkles className="w-4 h-4" />}
            >
              Launch AI Estimator
            </Button>
            <Button
              variant="glow"
              size="md"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenContact();
              }}
            >
              Request Quotation
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
