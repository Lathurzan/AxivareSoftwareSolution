"use client";

import React, { useState } from "react";
import { Modal } from "@/presentation/components/ui/Modal";
import { Button } from "@/presentation/components/ui/Button";
import { Badge } from "@/presentation/components/ui/Badge";
import { calculateProjectEstimate, EstimationSelections } from "@/infrastructure/services/estimatorEngine";
import { Sparkles, CheckCircle2, ChevronRight, ChevronLeft, ArrowRight, ShieldCheck, Clock, Users, Code, DollarSign } from "lucide-react";

interface AIEstimatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onProceedToQuote: (estimateSummary: string) => void;
  initialServiceTitle?: string;
}

export const AIEstimatorModal: React.FC<AIEstimatorModalProps> = ({
  isOpen,
  onClose,
  onProceedToQuote,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);

  const [selections, setSelections] = useState<EstimationSelections>({
    platformType: "web-saas",
    aiIntegration: "multi-agent-swarm",
    complianceLevel: "soc2",
    scaleTarget: "enterprise-scale",
    supportPlan: "pro-active-support",
  });

  const result = calculateProjectEstimate(selections);

  const handleNext = () => {
    if (step < 5) setStep((s) => (s + 1) as any);
  };

  const handleBack = () => {
    if (step > 1) setStep((s) => (s - 1) as any);
  };

  const handleFinish = () => {
    const summary = `AI Project Estimate: $${result.estimatedBudgetMin.toLocaleString()} - $${result.estimatedBudgetMax.toLocaleString()} USD | Duration: ~${result.estimatedDurationWeeks} Weeks | Platform: ${selections.platformType} | AI: ${selections.aiIntegration} | Compliance: ${selections.complianceLevel}`;
    onClose();
    onProceedToQuote(summary);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="AXIVARE AI Project Estimator"
      subtitle="Multi-step interactive budget, team allocation, and architecture calculator"
      maxWidth="4xl"
    >
      <div className="space-y-6">
        {/* Step Progress Bar */}
        <div className="flex items-center justify-between pb-4 border-b border-axivare-border">
          {[
            { num: 1, label: "Platform" },
            { num: 2, label: "AI Capabilities" },
            { num: 3, label: "Compliance" },
            { num: 4, label: "Scale Target" },
            { num: 5, label: "Instant Estimate" },
          ].map((s) => (
            <div
              key={s.num}
              onClick={() => setStep(s.num as any)}
              className={`flex items-center gap-2 cursor-pointer transition-colors ${
                step === s.num
                  ? "text-axivare-accent font-bold"
                  : step > s.num
                  ? "text-axivare-success"
                  : "text-axivare-muted"
              }`}
            >
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono font-bold border ${
                  step === s.num
                    ? "border-axivare-accent bg-axivare-accent/20 text-white shadow-blue-glow"
                    : step > s.num
                    ? "border-axivare-success bg-axivare-success/20 text-white"
                    : "border-axivare-border bg-axivare-surface"
                }`}
              >
                {step > s.num ? <CheckCircle2 className="w-4 h-4 text-axivare-success" /> : s.num}
              </div>
              <span className="hidden sm:inline text-xs">{s.label}</span>
            </div>
          ))}
        </div>

        {/* STEP 1: Platform Type */}
        {step === 1 && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">Select Primary Software Platform Type</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  id: "web-saas",
                  title: "Multi-Tenant Web SaaS",
                  desc: "Next.js, Node/Go microservices, RBAC, payment gateway, PostgreSQL.",
                },
                {
                  id: "ai-agent",
                  title: "Autonomous AI Agent Swarm",
                  desc: "LangGraph agentic loops, vector search, tool calling, SIEM logging.",
                },
                {
                  id: "enterprise-suite",
                  title: "Enterprise Microservices Suite",
                  desc: "Distributed event bus, Kubernetes EKS, CockroachDB, zero-trust gateway.",
                },
                {
                  id: "mobile-app",
                  title: "Cross-Platform Mobile Application",
                  desc: "Flutter native iOS & Android, GraphQL API, biometric security.",
                },
                {
                  id: "full-ecosystem",
                  title: "Full Digital Ecosystem",
                  desc: "Web SaaS + Mobile Apps + AI Agent Swarm + Multi-Region Cloud.",
                },
              ].map((opt) => (
                <div
                  key={opt.id}
                  onClick={() => setSelections({ ...selections, platformType: opt.id as any })}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    selections.platformType === opt.id
                      ? "border-axivare-accent bg-axivare-primary/15 shadow-blue-glow"
                      : "border-axivare-border bg-axivare-surface/60 hover:border-axivare-border/80"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-bold text-white text-sm">{opt.title}</h4>
                    {selections.platformType === opt.id && (
                      <CheckCircle2 className="w-4 h-4 text-axivare-accent" />
                    )}
                  </div>
                  <p className="text-xs text-axivare-muted">{opt.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: AI Capabilities */}
        {step === 2 && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">Select AI & Data Capabilities</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  id: "none",
                  title: "Standard Software Only",
                  desc: "No dedicated machine learning or AI models required.",
                },
                {
                  id: "rag-search",
                  title: "Enterprise RAG & Semantic Search",
                  desc: "Pinecone/Qdrant vector search across proprietary PDF/doc databases.",
                },
                {
                  id: "fine-tuned-llm",
                  title: "Custom Fine-Tuned LLM",
                  desc: "Fine-tuned Llama-3/Mistral models running on dedicated vLLM GPU clusters.",
                },
                {
                  id: "multi-agent-swarm",
                  title: "Multi-Agent Swarm Orchestration",
                  desc: "Self-healing autonomous agents executing complex operational workflows.",
                },
                {
                  id: "custom-vision-predictive",
                  title: "Computer Vision & Anomaly Analytics",
                  desc: "PyTorch multimodal processing, object tracking, and real-time fraud detection.",
                },
              ].map((opt) => (
                <div
                  key={opt.id}
                  onClick={() => setSelections({ ...selections, aiIntegration: opt.id as any })}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    selections.aiIntegration === opt.id
                      ? "border-axivare-accent bg-axivare-primary/15 shadow-blue-glow"
                      : "border-axivare-border bg-axivare-surface/60 hover:border-axivare-border/80"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-bold text-white text-sm">{opt.title}</h4>
                    {selections.aiIntegration === opt.id && (
                      <CheckCircle2 className="w-4 h-4 text-axivare-accent" />
                    )}
                  </div>
                  <p className="text-xs text-axivare-muted">{opt.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 3: Compliance */}
        {step === 3 && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">Select Security & Compliance Standards</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  id: "standard",
                  title: "Standard Enterprise Security",
                  desc: "HTTPS, OAuth2, bcrypt hashing, automated vulnerability scanning.",
                },
                {
                  id: "soc2",
                  title: "SOC2 Type II Audit Ready",
                  desc: "HashiCorp Vault secret management, role-based access, SIEM audit trail.",
                },
                {
                  id: "hipaa",
                  title: "HIPAA Compliant (Healthcare)",
                  desc: "AWS Nitro Enclave isolation, zero external LLM leakage, BAA readiness.",
                },
                {
                  id: "gdpr-iso",
                  title: "GDPR & ISO 27001 Blueprint",
                  desc: "Right-to-be-forgotten pipelines, encrypted multi-region storage.",
                },
              ].map((opt) => (
                <div
                  key={opt.id}
                  onClick={() => setSelections({ ...selections, complianceLevel: opt.id as any })}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    selections.complianceLevel === opt.id
                      ? "border-axivare-accent bg-axivare-primary/15 shadow-blue-glow"
                      : "border-axivare-border bg-axivare-surface/60 hover:border-axivare-border/80"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-bold text-white text-sm">{opt.title}</h4>
                    {selections.complianceLevel === opt.id && (
                      <CheckCircle2 className="w-4 h-4 text-axivare-accent" />
                    )}
                  </div>
                  <p className="text-xs text-axivare-muted">{opt.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 4: Scale Target */}
        {step === 4 && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">Select Target Deployment Scale & Load</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  id: "startup-v1",
                  title: "Startup MVP (1k - 50k Users)",
                  desc: "Optimized for speed to market and cost efficiency.",
                },
                {
                  id: "sme-growth",
                  title: "SME Growth (50k - 250k Users)",
                  desc: "High availability single-region cluster with auto-scaling.",
                },
                {
                  id: "enterprise-scale",
                  title: "Enterprise Scale (250k - 2M Users)",
                  desc: "Multi-region Kubernetes deployment with 99.99% uptime SLA.",
                },
                {
                  id: "global-hyper-scale",
                  title: "Global Hyper-Scale (2M+ Users)",
                  desc: "Active-active global edge routing, distributed SQL, dedicated DevOps.",
                },
              ].map((opt) => (
                <div
                  key={opt.id}
                  onClick={() => setSelections({ ...selections, scaleTarget: opt.id as any })}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    selections.scaleTarget === opt.id
                      ? "border-axivare-accent bg-axivare-primary/15 shadow-blue-glow"
                      : "border-axivare-border bg-axivare-surface/60 hover:border-axivare-border/80"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-bold text-white text-sm">{opt.title}</h4>
                    {selections.scaleTarget === opt.id && (
                      <CheckCircle2 className="w-4 h-4 text-axivare-accent" />
                    )}
                  </div>
                  <p className="text-xs text-axivare-muted">{opt.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 5: Calculated Result Dashboard */}
        {step === 5 && (
          <div className="space-y-6 animate-in fade-in">
            {/* Top Key Metrics Banner */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-axivare-primary/15 border border-axivare-primary/40 shadow-blue-glow">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase text-axivare-accent">ESTIMATED BUDGET RANGE</span>
                  <DollarSign className="w-4 h-4 text-axivare-accent" />
                </div>
                <div className="text-2xl font-extrabold text-white mt-1">
                  ${result.estimatedBudgetMin.toLocaleString()} - ${result.estimatedBudgetMax.toLocaleString()}
                </div>
                <span className="text-[10px] text-axivare-muted">Fixed-scope or milestone pricing model</span>
              </div>

              <div className="p-4 rounded-xl bg-axivare-surface/80 border border-axivare-border">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase text-axivare-accent">ESTIMATED TIMELINE</span>
                  <Clock className="w-4 h-4 text-axivare-accent" />
                </div>
                <div className="text-2xl font-extrabold text-white mt-1">
                  ~{result.estimatedDurationWeeks} Weeks
                </div>
                <span className="text-[10px] text-axivare-muted">Agile bi-weekly sprint deliveries</span>
              </div>

              <div className="p-4 rounded-xl bg-axivare-surface/80 border border-axivare-border">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase text-axivare-accent">COMPLIANCE SLA</span>
                  <ShieldCheck className="w-4 h-4 text-axivare-success" />
                </div>
                <div className="text-lg font-bold text-emerald-400 mt-1 uppercase">
                  {selections.complianceLevel} Guaranteed
                </div>
                <span className="text-[10px] text-axivare-muted">Includes security audit documentation</span>
              </div>
            </div>

            {/* Recommended Tech Stack & Team Composition */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Tech Stack Blueprint */}
              <div className="p-4 rounded-xl bg-axivare-surface/50 border border-axivare-border space-y-3">
                <h4 className="text-xs font-mono uppercase text-axivare-accent font-semibold flex items-center gap-1.5">
                  <Code className="w-4 h-4" /> Recommended Architecture Blueprint
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {result.recommendedArchitecture.map((tech) => (
                    <Badge key={tech} variant="blue" size="sm">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Dedicated Team Allocation */}
              <div className="p-4 rounded-xl bg-axivare-surface/50 border border-axivare-border space-y-3">
                <h4 className="text-xs font-mono uppercase text-axivare-accent font-semibold flex items-center gap-1.5">
                  <Users className="w-4 h-4" /> Assigned Senior Engineering Pod
                </h4>
                <div className="space-y-1.5">
                  {result.teamComposition.map((m) => (
                    <div key={m.role} className="flex items-center justify-between text-xs">
                      <span className="text-white font-medium">{m.role} ({m.count}x)</span>
                      <span className="text-axivare-muted">{m.skills.join(", ")}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Milestone Schedule */}
            <div className="p-4 rounded-xl bg-axivare-surface/40 border border-axivare-border space-y-2">
              <h4 className="text-xs font-mono uppercase text-axivare-accent font-semibold">
                Core Sprint Milestone Roadmap
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {result.keyMilestones.map((m, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-axivare-textSecondary">
                    <CheckCircle2 className="w-3.5 h-3.5 text-axivare-success shrink-0" />
                    <span>{m}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Action Controls */}
        <div className="pt-4 border-t border-axivare-border flex items-center justify-between">
          {step > 1 ? (
            <Button variant="ghost" size="sm" onClick={handleBack} leftIcon={<ChevronLeft className="w-4 h-4" />}>
              Back
            </Button>
          ) : (
            <div />
          )}

          {step < 5 ? (
            <Button variant="glow" size="sm" onClick={handleNext} rightIcon={<ChevronRight className="w-4 h-4" />}>
              Next Step
            </Button>
          ) : (
            <Button variant="glow" size="md" onClick={handleFinish} rightIcon={<ArrowRight className="w-4 h-4" />}>
              Pre-Fill Quotation Request
            </Button>
          )}
        </div>
      </div>
    </Modal>
  );
};
