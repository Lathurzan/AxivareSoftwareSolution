"use client";

import React, { useState } from "react";
import { getServices } from "@/infrastructure/repositories/servicesRepository";
import { ServiceItem } from "@/domain/types";
import { SectionHeading } from "@/presentation/components/ui/SectionHeading";
import { GlassCard } from "@/presentation/components/ui/GlassCard";
import { Badge } from "@/presentation/components/ui/Badge";
import { Button } from "@/presentation/components/ui/Button";
import { Modal } from "@/presentation/components/ui/Modal";
import { motion } from "framer-motion";
import {
  BrainCircuit,
  Bot,
  Layers,
  Cloud,
  Database,
  Smartphone,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  ChevronRight,
} from "lucide-react";

const ICON_MAP: Record<string, React.ReactNode> = {
  BrainCircuit: <BrainCircuit className="w-6 h-6 text-axivare-accent" />,
  Bot: <Bot className="w-6 h-6 text-axivare-accent" />,
  Layers: <Layers className="w-6 h-6 text-axivare-accent" />,
  CloudServer: <Cloud className="w-6 h-6 text-axivare-accent" />,
  Database: <Database className="w-6 h-6 text-axivare-accent" />,
  Smartphone: <Smartphone className="w-6 h-6 text-axivare-accent" />,
};

interface ServicesSectionProps {
  onSelectServiceForEstimate: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectServiceForEstimate }) => {
  const services = getServices();
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <section id="services" className="py-20 relative z-10 border-t border-axivare-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          pillText="Core Enterprise Capabilities"
          title="Engineered for Scalability,"
          gradientText="Precision & Security"
          description="From custom fine-tuned LLM inference to resilient microservice topologies, AXIVARE delivers production-ready software solutions built to enterprise standards."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <GlassCard
                variant="interactive"
                className="h-full flex flex-col justify-between group"
                onClick={() => setSelectedService(service)}
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-axivare-primary/10 border border-axivare-primary/30 group-hover:scale-110 transition-transform">
                      {ICON_MAP[service.iconName] || <BrainCircuit className="w-6 h-6 text-axivare-accent" />}
                    </div>
                    <Badge variant={service.isFeatured ? "blue" : "outline"}>
                      {service.category}
                    </Badge>
                  </div>

                  {/* Title & Short Description */}
                  <h3 className="text-xl font-bold text-white group-hover:text-axivare-accent transition-colors mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-axivare-textSecondary leading-relaxed mb-6">
                    {service.shortDescription}
                  </p>

                  {/* Key Features Bullet List */}
                  <ul className="space-y-2 mb-6">
                    {service.features.slice(0, 3).map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-xs text-axivare-muted">
                        <CheckCircle2 className="w-3.5 h-3.5 text-axivare-success shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer Action Bar */}
                <div className="pt-4 border-t border-axivare-border/60 flex items-center justify-between">
                  <span className="text-xs font-semibold text-axivare-accent flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    View Architecture Specs <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {service.technologies.slice(0, 2).map((tech) => (
                      <span key={tech} className="px-2 py-0.5 rounded text-[10px] bg-axivare-surface border border-axivare-border text-axivare-muted">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Deep-Dive Modal Drawer for Capability Specifications */}
      {selectedService && (
        <Modal
          isOpen={!!selectedService}
          onClose={() => setSelectedService(null)}
          title={selectedService.title}
          subtitle={`Category: ${selectedService.category} | Enterprise Specifications`}
          maxWidth="2xl"
        >
          <div className="space-y-6">
            <p className="text-sm text-axivare-textSecondary leading-relaxed">
              {selectedService.fullDescription}
            </p>

            {/* Comprehensive Features */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-axivare-accent mb-3 font-semibold">
                Capability Blueprint & Features
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedService.features.map((feat) => (
                  <div key={feat} className="p-3 rounded-xl bg-axivare-surface/80 border border-axivare-border flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-axivare-success shrink-0 mt-0.5" />
                    <span className="text-xs text-white font-medium">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Tech Stack */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-axivare-accent mb-2 font-semibold">
                Technology Stack Used
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedService.technologies.map((tech) => (
                  <Badge key={tech} variant="blue" size="md">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Key Deliverables */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-axivare-accent mb-2 font-semibold">
                Client Deliverables & Repositories
              </h4>
              <ul className="space-y-2">
                {selectedService.deliverables.map((del) => (
                  <li key={del} className="flex items-center gap-2 text-xs text-axivare-textSecondary">
                    <div className="w-1.5 h-1.5 rounded-full bg-axivare-accent" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <div className="pt-4 border-t border-axivare-border flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs text-axivare-muted">
                100% Code Ownership & SOC2 Compliance Ready
              </span>
              <Button
                variant="glow"
                size="sm"
                onClick={() => {
                  const title = selectedService.title;
                  setSelectedService(null);
                  onSelectServiceForEstimate(title);
                }}
                leftIcon={<Sparkles className="w-4 h-4" />}
              >
                Estimate This Service Budget
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
};
