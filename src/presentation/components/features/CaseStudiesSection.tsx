"use client";

import React, { useState } from "react";
import { getCaseStudies } from "@/infrastructure/repositories/caseStudiesRepository";
import { CaseStudyItem, IndustryType } from "@/domain/types";
import { SectionHeading } from "@/presentation/components/ui/SectionHeading";
import { GlassCard } from "@/presentation/components/ui/GlassCard";
import { Badge } from "@/presentation/components/ui/Badge";
import { Button } from "@/presentation/components/ui/Button";
import { Modal } from "@/presentation/components/ui/Modal";
import { Tabs } from "@/presentation/components/ui/Tabs";
import { motion } from "framer-motion";
import { TrendingUp, CheckCircle2, Quote, ArrowUpRight, ShieldCheck } from "lucide-react";

export const CaseStudiesSection: React.FC = () => {
  const allCaseStudies = getCaseStudies();
  const [activeIndustry, setActiveIndustry] = useState<string>("All");
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudyItem | null>(null);

  const industryTabs = [
    { id: "All", label: "All Industries", count: allCaseStudies.length },
    { id: "Financial Services", label: "Financial Services" },
    { id: "Healthcare", label: "Healthcare" },
    { id: "Logistics", label: "Logistics" },
    { id: "Startups", label: "Startups" },
  ];

  const filteredCaseStudies =
    activeIndustry === "All"
      ? allCaseStudies
      : allCaseStudies.filter((cs) => cs.clientIndustry === activeIndustry);

  return (
    <section id="case-studies" className="py-20 relative z-10 border-t border-axivare-border/50 bg-axivare-surface/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          pillText="Proven Enterprise Impact"
          title="Case Studies & Technical"
          gradientText="Success Stories"
          description="Real-world results delivered to high-concurrency enterprises, healthcare networks, financial institutions, and hyper-growth SaaS platforms."
        />

        {/* Filter Tabs */}
        <div className="flex justify-center mb-10">
          <Tabs
            tabs={industryTabs}
            activeTab={activeIndustry}
            onChange={(id) => setActiveIndustry(id)}
          />
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredCaseStudies.map((cs, idx) => (
            <motion.div
              key={cs.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <GlassCard
                variant="glow"
                className="h-full flex flex-col justify-between group cursor-pointer"
                onClick={() => setSelectedCaseStudy(cs)}
              >
                <div>
                  {/* Header info */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-bold text-axivare-accent uppercase tracking-wider">
                      {cs.clientName}
                    </span>
                    <div className="flex items-center gap-2">
                      <Badge variant="blue">{cs.clientIndustry}</Badge>
                      <Badge variant="outline">{cs.clientScale}</Badge>
                    </div>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-xl font-bold text-white group-hover:text-axivare-accent transition-colors mb-2">
                    {cs.title}
                  </h3>
                  <p className="text-xs text-axivare-textSecondary leading-relaxed mb-6">
                    {cs.tagline}
                  </p>

                  {/* Quantitative ROI Metrics Cards */}
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    {cs.metrics.map((m) => (
                      <div key={m.label} className="p-3 rounded-xl bg-axivare-surface/90 border border-axivare-border text-center">
                        <div className="text-lg font-extrabold text-white tracking-tight bg-gradient-to-r from-white to-axivare-textSecondary bg-clip-text">
                          {m.value}
                        </div>
                        <div className="text-[10px] font-semibold text-axivare-accent mt-0.5">{m.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Testimonial & Action Bar */}
                <div className="pt-4 border-t border-axivare-border/60">
                  {cs.testimonial && (
                    <div className="mb-4 text-xs text-axivare-muted italic flex items-start gap-2">
                      <Quote className="w-4 h-4 text-axivare-accent shrink-0 not-italic mt-0.5" />
                      <span>&ldquo;{cs.testimonial.quote.slice(0, 110)}...&rdquo;</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-xs font-semibold text-axivare-accent">
                    <span>Explore Full Case Study & Architecture</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      {selectedCaseStudy && (
        <Modal
          isOpen={!!selectedCaseStudy}
          onClose={() => setSelectedCaseStudy(null)}
          title={selectedCaseStudy.clientName}
          subtitle={`Industry: ${selectedCaseStudy.clientIndustry} | ${selectedCaseStudy.clientScale}`}
          maxWidth="4xl"
        >
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white">{selectedCaseStudy.title}</h3>

            {/* Metrics Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {selectedCaseStudy.metrics.map((m) => (
                <div key={m.label} className="p-4 rounded-xl bg-axivare-primary/15 border border-axivare-primary/40 text-center">
                  <div className="text-2xl font-extrabold text-white">{m.value}</div>
                  <div className="text-xs font-bold text-axivare-accent mt-1">{m.label}</div>
                  <div className="text-[10px] text-axivare-muted mt-0.5">{m.description}</div>
                </div>
              ))}
            </div>

            {/* Challenge & Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 rounded-xl bg-axivare-surface/60 border border-axivare-border space-y-2">
                <h4 className="text-xs font-mono uppercase text-red-400 font-semibold">The Technical Challenge</h4>
                <p className="text-xs text-axivare-textSecondary leading-relaxed">{selectedCaseStudy.challenge}</p>
              </div>

              <div className="p-4 rounded-xl bg-axivare-surface/60 border border-axivare-border space-y-2">
                <h4 className="text-xs font-mono uppercase text-emerald-400 font-semibold">AXIVARE Engineering Solution</h4>
                <p className="text-xs text-axivare-textSecondary leading-relaxed">{selectedCaseStudy.solution}</p>
              </div>
            </div>

            {/* Architecture Highlights */}
            <div>
              <h4 className="text-xs font-mono uppercase text-axivare-accent font-semibold mb-3">
                System Architecture Highlights
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedCaseStudy.architectureDetails.map((det) => (
                  <div key={det} className="p-3 rounded-xl bg-axivare-surface/40 border border-axivare-border text-xs text-white flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-axivare-success shrink-0" />
                    <span>{det}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonial Quote */}
            {selectedCaseStudy.testimonial && (
              <div className="p-4 rounded-xl bg-axivare-card border border-axivare-primary/30 space-y-2">
                <div className="text-xs text-white italic">&ldquo;{selectedCaseStudy.testimonial.quote}&rdquo;</div>
                <div className="text-xs font-bold text-axivare-accent">
                  — {selectedCaseStudy.testimonial.authorName}, {selectedCaseStudy.testimonial.authorRole}
                </div>
              </div>
            )}
          </div>
        </Modal>
      )}
    </section>
  );
};
