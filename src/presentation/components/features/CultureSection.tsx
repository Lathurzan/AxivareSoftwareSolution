"use client";

import React from "react";
import { AXIVARE_BRAND } from "@/infrastructure/config/branding";
import { SectionHeading } from "@/presentation/components/ui/SectionHeading";
import { GlassCard } from "@/presentation/components/ui/GlassCard";
import { Badge } from "@/presentation/components/ui/Badge";
import { motion } from "framer-motion";
import { ShieldCheck, Eye, Cpu, Lock, TrendingUp, Zap, Globe, CheckCircle2 } from "lucide-react";

const VALUE_ICONS: Record<string, React.ReactNode> = {
  ShieldCheck: <ShieldCheck className="w-6 h-6 text-axivare-success" />,
  Eye: <Eye className="w-6 h-6 text-axivare-accent" />,
  Cpu: <Cpu className="w-6 h-6 text-blue-400" />,
  Lock: <Lock className="w-6 h-6 text-purple-400" />,
  TrendingUp: <TrendingUp className="w-6 h-6 text-emerald-400" />,
  Zap: <Zap className="w-6 h-6 text-yellow-400" />,
};

export const CultureSection: React.FC = () => {
  return (
    <section id="culture" className="py-20 relative z-10 border-t border-axivare-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          pillText="Engineering Organization & Culture"
          title="Built on Principles of"
          gradientText="Transparency & Excellence"
          description="We think like technical leads, not quick code generators. Every architecture decision prioritizes maintainability, security, and long-term business resilience."
        />

        {/* Mission & Vision Banner */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <GlassCard variant="glow" className="space-y-3">
            <Badge variant="blue">Our Enterprise Mission</Badge>
            <h3 className="text-xl font-bold text-white">Empowering Global Enterprises Through Intelligent Software</h3>
            <p className="text-sm text-axivare-textSecondary leading-relaxed">
              {AXIVARE_BRAND.mission}
            </p>
          </GlassCard>

          <GlassCard variant="glow" className="space-y-3">
            <Badge variant="accent">Our Long-Term Vision</Badge>
            <h3 className="text-xl font-bold text-white">Defining the Standard for Production AI Systems</h3>
            <p className="text-sm text-axivare-textSecondary leading-relaxed">
              {AXIVARE_BRAND.vision}
            </p>
          </GlassCard>
        </div>

        {/* Core Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {AXIVARE_BRAND.coreValues.map((val, idx) => (
            <motion.div
              key={val.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
            >
              <GlassCard variant="default" className="h-full space-y-3 hover:border-axivare-primary/50 transition-colors">
                <div className="p-3 rounded-xl bg-axivare-surface border border-axivare-border inline-block">
                  {VALUE_ICONS[val.icon] || <ShieldCheck className="w-6 h-6 text-axivare-accent" />}
                </div>
                <h4 className="text-lg font-bold text-white">{val.title}</h4>
                <p className="text-xs text-axivare-textSecondary leading-relaxed">{val.description}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Security & Compliance Grid */}
        <div className="p-8 rounded-2xl bg-axivare-card/80 border border-axivare-border/80 shadow-glass backdrop-blur-xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-axivare-border">
            <div>
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Lock className="w-5 h-5 text-axivare-accent" /> Enterprise Security & Compliance Architecture
              </h3>
              <p className="text-xs text-axivare-muted mt-1">
                All software designed and deployed by AXIVARE meets rigorous international regulatory benchmarks.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="success">SOC2 Type II Ready</Badge>
              <Badge variant="blue">HIPAA Verified</Badge>
              <Badge variant="accent">ISO 27001</Badge>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6">
            {[
              { label: "SOC2 Type II Controls", desc: "Automated SIEM logging & access auditing." },
              { label: "HIPAA Data Isolation", desc: "AWS Nitro enclave private execution." },
              { label: "GDPR Right-to-Erasure", desc: "Automated tenant data purging pipelines." },
              { label: "Zero-Trust Encryption", desc: "AES-256 at rest & TLS 1.3 in transit." },
            ].map((sec) => (
              <div key={sec.label} className="p-3.5 rounded-xl bg-axivare-surface/60 border border-axivare-border text-xs space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-white">
                  <CheckCircle2 className="w-3.5 h-3.5 text-axivare-success" />
                  <span>{sec.label}</span>
                </div>
                <p className="text-[11px] text-axivare-muted">{sec.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
