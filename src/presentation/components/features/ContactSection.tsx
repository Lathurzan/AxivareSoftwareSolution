"use client";

import React, { useState, useEffect } from "react";
import { SectionHeading } from "@/presentation/components/ui/SectionHeading";
import { GlassCard } from "@/presentation/components/ui/GlassCard";
import { Button } from "@/presentation/components/ui/Button";
import { Input } from "@/presentation/components/ui/Input";
import { Select } from "@/presentation/components/ui/Select";
import { Badge } from "@/presentation/components/ui/Badge";
import { AXIVARE_BRAND } from "@/infrastructure/config/branding";
import { LeadFormSchema, LeadFormData } from "@/infrastructure/validators/forms";
import { submitLeadForm } from "@/infrastructure/services/leadSubmissionService";
import { Mail, Phone, MapPin, Clock, CheckCircle2, Send, Calendar, ShieldCheck, Sparkles } from "lucide-react";

interface ContactSectionProps {
  prefilledEstimate?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ prefilledEstimate }) => {
  const [formData, setFormData] = useState<LeadFormData>({
    fullName: "",
    email: "",
    companyName: "",
    companySize: "10-50",
    industry: "Enterprise",
    serviceInterest: ["Artificial Intelligence & ML"],
    budgetRange: "$50k - $150k",
    timeline: "1 - 3 Months",
    projectOverview: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionFeedback, setSubmissionFeedback] = useState<{ referenceId: string; message: string } | null>(null);

  useEffect(() => {
    if (prefilledEstimate) {
      setFormData((prev) => ({
        ...prev,
        projectOverview: `${prefilledEstimate}\n\nAdditional Enterprise Context: `,
      }));
    }
  }, [prefilledEstimate]);

  const handleToggleService = (service: string) => {
    setFormData((prev) => {
      const exists = prev.serviceInterest.includes(service);
      const updated = exists
        ? prev.serviceInterest.filter((s) => s !== service)
        : [...prev.serviceInterest, service];
      return { ...prev, serviceInterest: updated.length ? updated : [service] };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const validation = LeadFormSchema.safeParse(formData);
    if (!validation.success) {
      const fieldErrors: Record<string, string> = {};
      validation.error.issues.forEach((issue) => {
        if (issue.path[0]) {
          fieldErrors[issue.path[0] as string] = issue.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await submitLeadForm(formData);
      setSubmissionFeedback({ referenceId: res.referenceId, message: res.message });
    } catch {
      setErrors({ global: "Failed to submit lead request. Please check connection." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 relative z-10 border-t border-axivare-border/50 bg-axivare-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          pillText="Direct Lead & Consultation Channel"
          title="Initiate Your Enterprise"
          gradientText="Software Project"
          description="Speak directly with senior software architects and AI engineering leads. We provide non-disclosure agreements (NDAs) and respond within 4 business hours."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Contact & Global Offices */}
          <div className="lg:col-span-5 space-y-6">
            <GlassCard variant="glow" className="space-y-6">
              <div className="space-y-1">
                <Badge variant="blue">Enterprise Service Level Agreement</Badge>
                <h3 className="text-xl font-bold text-white">4-Hour Architect Response SLA</h3>
                <p className="text-xs text-axivare-textSecondary leading-relaxed">
                  Your inquiry is reviewed directly by our Lead Technical Architect and Principal AI System Designer—never delegated to junior sales reps.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-axivare-border text-xs text-axivare-textSecondary">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-axivare-surface border border-axivare-border text-axivare-accent">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-axivare-muted block text-[10px] uppercase font-mono">DIRECT EMAIL</span>
                    <a href={`mailto:${AXIVARE_BRAND.contactInfo.salesEmail}`} className="text-white font-semibold hover:text-axivare-accent">
                      {AXIVARE_BRAND.contactInfo.salesEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-axivare-surface border border-axivare-border text-axivare-accent">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-axivare-muted block text-[10px] uppercase font-mono">GLOBAL ENTERPRISE DESK</span>
                    <span className="text-white font-semibold">{AXIVARE_BRAND.contactInfo.phone}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-axivare-surface border border-axivare-border text-axivare-accent">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-axivare-muted block text-[10px] uppercase font-mono">HEADQUARTERS</span>
                    <span className="text-white font-semibold">{AXIVARE_BRAND.contactInfo.headquarters}</span>
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* Online Consultation Calendar Preview Box */}
            <div className="p-6 rounded-2xl bg-axivare-card/60 border border-axivare-border space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase text-axivare-accent font-semibold flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" /> Online Consultation Booking
                </span>
                <Badge variant="success">Calendar Active</Badge>
              </div>
              <p className="text-xs text-axivare-muted">
                Need an immediate 30-minute technical architecture alignment session? You can schedule directly on our lead architect&apos;s calendar after submitting your quotation details.
              </p>
            </div>
          </div>

          {/* Right Column: Lead Form */}
          <div className="lg:col-span-7">
            <GlassCard variant="default">
              {submissionFeedback ? (
                <div className="p-8 text-center space-y-4">
                  <CheckCircle2 className="w-16 h-16 text-axivare-success mx-auto animate-bounce" />
                  <h3 className="text-2xl font-extrabold text-white">Quotation Request Routed</h3>
                  <Badge variant="blue" size="md">Reference ID: {submissionFeedback.referenceId}</Badge>
                  <p className="text-sm text-axivare-textSecondary leading-relaxed">
                    {submissionFeedback.message}
                  </p>
                  <Button variant="outline" size="sm" onClick={() => setSubmissionFeedback(null)}>
                    Submit Another Inquiry
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Full Name *"
                      placeholder="e.g. Marcus Vance"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      error={errors.fullName}
                    />
                    <Input
                      label="Corporate Email *"
                      type="email"
                      placeholder="marcus@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      error={errors.email}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <Input
                      label="Company Name *"
                      placeholder="Acme Corp"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      error={errors.companyName}
                    />
                    <Select
                      label="Company Size"
                      value={formData.companySize}
                      onChange={(e) => setFormData({ ...formData, companySize: e.target.value })}
                      options={[
                        { value: "1-10", label: "1 - 10 Employees" },
                        { value: "10-50", label: "10 - 50 Employees" },
                        { value: "50-250", label: "50 - 250 Employees" },
                        { value: "250-1000", label: "250 - 1,000 Employees" },
                        { value: "1000+", label: "1,000+ Enterprise" },
                      ]}
                    />
                    <Select
                      label="Industry"
                      value={formData.industry}
                      onChange={(e) => setFormData({ ...formData, industry: e.target.value as any })}
                      options={AXIVARE_BRAND.targetIndustries.map((ind) => ({ value: ind, label: ind }))}
                    />
                  </div>

                  {/* Capabilities of Interest Multi-Pill Selection */}
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-axivare-textSecondary tracking-wide uppercase">
                      Capabilities of Interest *
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {[
                        "Artificial Intelligence & ML",
                        "Autonomous AI Agents",
                        "Enterprise Software & SaaS",
                        "Cloud Engineering & DevOps",
                        "Data Pipelines & Analytics",
                        "Cross-Platform Mobile",
                      ].map((service) => {
                        const selected = formData.serviceInterest.includes(service);
                        return (
                          <button
                            type="button"
                            key={service}
                            onClick={() => handleToggleService(service)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                              selected
                                ? "border-axivare-accent bg-axivare-primary/20 text-white shadow-blue-glow"
                                : "border-axivare-border bg-axivare-surface/60 text-axivare-muted hover:text-white"
                            }`}
                          >
                            {service}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Select
                      label="Estimated Budget Range"
                      value={formData.budgetRange}
                      onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                      options={[
                        { value: "$25k - $50k", label: "$25,000 - $50,000 USD" },
                        { value: "$50k - $150k", label: "$50,000 - $150,000 USD" },
                        { value: "$150k - $300k", label: "$150,000 - $300,000 USD" },
                        { value: "$300k+", label: "$300,000+ Enterprise Platform" },
                      ]}
                    />
                    <Select
                      label="Target Delivery Timeline"
                      value={formData.timeline}
                      onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                      options={[
                        { value: "Immediate", label: "Immediate (< 1 Month)" },
                        { value: "1 - 3 Months", label: "1 - 3 Months" },
                        { value: "3 - 6 Months", label: "3 - 6 Months" },
                        { value: "Flexible", label: "Flexible Roadmap" },
                      ]}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-axivare-textSecondary tracking-wide uppercase">
                      Project Overview & Technical Requirements *
                    </label>
                    <textarea
                      rows={4}
                      value={formData.projectOverview}
                      onChange={(e) => setFormData({ ...formData, projectOverview: e.target.value })}
                      placeholder="Describe your project goals, technical constraints, user scale, or AI requirements..."
                      className="w-full px-4 py-3 rounded-xl bg-axivare-surface/70 border border-axivare-border text-white text-xs placeholder-axivare-muted focus:outline-none focus:border-axivare-accent custom-scrollbar"
                    />
                    {errors.projectOverview && <p className="text-xs text-axivare-danger">{errors.projectOverview}</p>}
                  </div>

                  <div className="pt-4 border-t border-axivare-border flex items-center justify-between">
                    <span className="text-xs text-axivare-muted flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-axivare-success" /> Mutual NDA Included
                    </span>
                    <Button variant="glow" size="md" isLoading={isSubmitting} type="submit" rightIcon={<Send className="w-4 h-4" />}>
                      Request Technical Quotation
                    </Button>
                  </div>
                </form>
              )}
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
};
