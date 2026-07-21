"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/presentation/components/ui/Button";
import { Badge } from "@/presentation/components/ui/Badge";
import { AnimatedCounter } from "@/presentation/components/ui/AnimatedCounter";
import { AXIVARE_BRAND } from "@/infrastructure/config/branding";
import { Sparkles, Terminal, ArrowRight, ShieldCheck, Cpu, Database, Cloud, Zap, CheckCircle2 } from "lucide-react";

interface HeroSectionProps {
  onOpenEstimator: () => void;
  onOpenContact: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenEstimator, onOpenContact }) => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Announcement Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-6"
        >
          <Badge variant="blue" size="md" className="py-1 px-4 cursor-pointer hover:border-axivare-accent transition-colors" onClick={onOpenEstimator}>
            <Sparkles className="w-3.5 h-3.5 text-axivare-accent animate-spin-slow" />
            <span>Introducing AXIVARE AI Project Estimator v1.0</span>
            <ArrowRight className="w-3.5 h-3.5 text-axivare-accent" />
          </Badge>
        </motion.div>

        {/* Main Headline & Subtitle */}
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1]"
          >
            Building Intelligent Software That Drives{" "}
            <span className="bg-gradient-to-r from-axivare-primary via-axivare-accent to-blue-200 bg-clip-text text-transparent">
              Enterprise Growth
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-axivare-textSecondary max-w-2xl mx-auto font-normal leading-relaxed"
          >
            We engineer enterprise Artificial Intelligence, autonomous AI agent swarms, resilient cloud microservices, and custom SaaS platforms built to scale to millions of concurrent users.
          </motion.p>

          {/* Call to Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <Button
              variant="glow"
              size="lg"
              onClick={onOpenContact}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Request Enterprise Quotation
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={onOpenEstimator}
              leftIcon={<Sparkles className="w-4 h-4 text-axivare-accent" />}
            >
              Calculate AI Project Budget
            </Button>
          </motion.div>

          {/* Enterprise Guarantees Pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-6 pt-6 text-xs font-mono text-axivare-muted"
          >
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-axivare-success" /> SOC2 Type II Certified
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-axivare-success" /> HIPAA & GDPR Ready
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-axivare-success" /> 99.99% SLA Uptime
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-axivare-success" /> Clean SOLID Architecture
            </span>
          </motion.div>
        </div>

        {/* Interactive Futuristic AI Architecture Preview Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-14 max-w-5xl mx-auto rounded-2xl bg-axivare-card/90 border border-axivare-border/80 shadow-blue-glow overflow-hidden p-6 sm:p-8 backdrop-blur-2xl"
        >
          {/* Mock IDE / Architecture Window Header */}
          <div className="flex items-center justify-between pb-4 border-b border-axivare-border mb-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-2 text-xs font-mono text-axivare-muted flex items-center gap-1">
                <Terminal className="w-3.5 h-3.5 text-axivare-accent" /> axivare-enterprise-core.v1.0.engine
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="blue" size="sm">Active SLA: 99.99%</Badge>
              <Badge variant="success" size="sm">All Systems Operational</Badge>
            </div>
          </div>

          {/* Interactive Graphic: Topology Nodes Flow */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-left">
            <div className="p-4 rounded-xl bg-axivare-surface/80 border border-axivare-border hover:border-axivare-primary/50 transition-colors space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase text-axivare-muted">01. INGESTION</span>
                <Cpu className="w-4 h-4 text-axivare-accent" />
              </div>
              <h4 className="text-sm font-bold text-white">Edge Gateway</h4>
              <p className="text-xs text-axivare-muted">Zero-trust mTLS proxy processing 45,000 requests/sec.</p>
            </div>

            <div className="p-4 rounded-xl bg-axivare-surface/80 border border-axivare-primary/40 shadow-blue-glow space-y-2 relative">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase text-axivare-accent">02. REASONING</span>
                <Sparkles className="w-4 h-4 text-axivare-accent animate-pulse" />
              </div>
              <h4 className="text-sm font-bold text-white">AI Agent Swarm</h4>
              <p className="text-xs text-axivare-muted">LangGraph cyclic loops executing tool calls autonomously.</p>
            </div>

            <div className="p-4 rounded-xl bg-axivare-surface/80 border border-axivare-border hover:border-axivare-primary/50 transition-colors space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase text-axivare-muted">03. DATA STORE</span>
                <Database className="w-4 h-4 text-axivare-accent" />
              </div>
              <h4 className="text-sm font-bold text-white">Vector & SQL Lake</h4>
              <p className="text-xs text-axivare-muted">Pinecone vector search + CockroachDB distributed SQL.</p>
            </div>

            <div className="p-4 rounded-xl bg-axivare-surface/80 border border-axivare-border hover:border-axivare-primary/50 transition-colors space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase text-axivare-muted">04. ORCHESTRATION</span>
                <Cloud className="w-4 h-4 text-axivare-accent" />
              </div>
              <h4 className="text-sm font-bold text-white">Cloud Kubernetes</h4>
              <p className="text-xs text-axivare-muted">Multi-region EKS auto-scaling with Terraform GitOps.</p>
            </div>
          </div>
        </motion.div>

        {/* Enterprise Metrics Counter Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
        >
          {AXIVARE_BRAND.metrics.map((metric) => (
            <div key={metric.label} className="p-6 rounded-2xl bg-axivare-surface/40 border border-axivare-border/60 backdrop-blur-md">
              <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight bg-gradient-to-r from-white to-axivare-textSecondary bg-clip-text">
                <AnimatedCounter value={metric.value} />
              </div>
              <div className="text-sm font-semibold text-axivare-accent mt-1">{metric.label}</div>
              <div className="text-xs text-axivare-muted mt-0.5">{metric.subtext}</div>
            </div>
          ))}
        </motion.div>

        {/* Client Logos Marquee */}
        <div className="mt-16 pt-8 border-t border-axivare-border/50 text-center">
          <p className="text-xs font-mono uppercase tracking-widest text-axivare-muted mb-6">
            TRUSTED BY FORWARD-THINKING ENTERPRISES & INNOVATIVE STARTUPS
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-12 opacity-60 grayscale hover:grayscale-0 transition-all">
            {AXIVARE_BRAND.trustLogos.map((logo) => (
              <span key={logo} className="text-sm font-bold text-white tracking-wider uppercase hover:text-axivare-accent transition-colors">
                {logo}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
