"use client";

import React, { useState } from "react";
import { getCareerPositions } from "@/infrastructure/repositories/careersRepository";
import { JobPosition } from "@/domain/types";
import { SectionHeading } from "@/presentation/components/ui/SectionHeading";
import { GlassCard } from "@/presentation/components/ui/GlassCard";
import { Badge } from "@/presentation/components/ui/Badge";
import { Button } from "@/presentation/components/ui/Button";
import { Modal } from "@/presentation/components/ui/Modal";
import { Input } from "@/presentation/components/ui/Input";
import { JobApplicationSchema, JobApplicationData } from "@/infrastructure/validators/forms";
import { submitJobApplication } from "@/infrastructure/services/leadSubmissionService";
import { motion } from "framer-motion";
import { Briefcase, MapPin, CheckCircle2, ArrowRight, Upload, Sparkles } from "lucide-react";

export const CareersSection: React.FC = () => {
  const jobs = getCareerPositions();
  const [selectedJob, setSelectedJob] = useState<JobPosition | null>(null);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);

  // Application Form State
  const [formData, setFormData] = useState<JobApplicationData>({
    jobId: "",
    fullName: "",
    email: "",
    phone: "",
    linkedinUrl: "",
    githubUrl: "",
    portfolioUrl: "",
    coverNote: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<string | null>(null);

  const handleOpenApply = (job: JobPosition) => {
    setSelectedJob(job);
    setFormData((prev) => ({ ...prev, jobId: job.id }));
    setErrors({});
    setSubmitResult(null);
    setIsApplyModalOpen(true);
  };

  const handleSubmitApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const validation = JobApplicationSchema.safeParse(formData);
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
      const res = await submitJobApplication(formData);
      setSubmitResult(res.message);
    } catch {
      setErrors({ global: "An error occurred submitting your application. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="careers" className="py-20 relative z-10 border-t border-axivare-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          pillText="We're Hiring Technical Talent"
          title="Join AXIVARE's Senior"
          gradientText="Engineering Team"
          description="Work on high-concurrency enterprise software, autonomous AI agent swarms, zero-trust cloud topologies, and next-generation SaaS architectures."
        />

        {/* Jobs List */}
        <div className="space-y-6 max-w-5xl mx-auto">
          {jobs.map((job, idx) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <GlassCard variant="default" className="hover:border-axivare-primary/50 transition-all">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="blue">{job.department}</Badge>
                      <Badge variant="outline">
                        <MapPin className="w-3 h-3 text-axivare-accent" /> {job.location}
                      </Badge>
                      <Badge variant="accent">{job.experienceLevel}</Badge>
                    </div>

                    <h3 className="text-xl font-bold text-white">{job.title}</h3>
                    <p className="text-xs text-axivare-textSecondary leading-relaxed max-w-2xl">
                      {job.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {job.techStack.map((tech) => (
                        <span key={tech} className="px-2 py-0.5 rounded text-[10px] bg-axivare-surface border border-axivare-border text-axivare-muted">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="shrink-0 flex items-center gap-3">
                    <Button
                      variant="glow"
                      size="sm"
                      onClick={() => handleOpenApply(job)}
                      rightIcon={<ArrowRight className="w-4 h-4" />}
                    >
                      Apply Now
                    </Button>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Application Modal */}
      {selectedJob && (
        <Modal
          isOpen={isApplyModalOpen}
          onClose={() => setIsApplyModalOpen(false)}
          title={`Apply: ${selectedJob.title}`}
          subtitle={`Department: ${selectedJob.department} | ${selectedJob.location}`}
          maxWidth="2xl"
        >
          {submitResult ? (
            <div className="p-6 rounded-2xl bg-axivare-primary/15 border border-axivare-primary/40 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-axivare-success mx-auto animate-bounce" />
              <h3 className="text-lg font-bold text-white">Application Received</h3>
              <p className="text-xs text-axivare-textSecondary leading-relaxed">{submitResult}</p>
              <Button variant="outline" size="sm" onClick={() => setIsApplyModalOpen(false)}>
                Close Window
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmitApplication} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Full Name *"
                  placeholder="e.g. Elena Rostova"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  error={errors.fullName}
                />
                <Input
                  label="Email Address *"
                  type="email"
                  placeholder="elena@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  error={errors.email}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Phone Number *"
                  placeholder="+1 (555) 019-2834"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  error={errors.phone}
                />
                <Input
                  label="LinkedIn Profile URL"
                  placeholder="https://linkedin.com/in/..."
                  value={formData.linkedinUrl}
                  onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })}
                  error={errors.linkedinUrl}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="GitHub / Code Repository URL"
                  placeholder="https://github.com/..."
                  value={formData.githubUrl}
                  onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                  error={errors.githubUrl}
                />
                <Input
                  label="Personal Website / Portfolio"
                  placeholder="https://..."
                  value={formData.portfolioUrl}
                  onChange={(e) => setFormData({ ...formData, portfolioUrl: e.target.value })}
                  error={errors.portfolioUrl}
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-axivare-textSecondary tracking-wide uppercase">
                  Engineering Achievements & Cover Note *
                </label>
                <textarea
                  rows={4}
                  value={formData.coverNote}
                  onChange={(e) => setFormData({ ...formData, coverNote: e.target.value })}
                  placeholder="Highlight key software architectures, AI models, or distributed systems you have designed..."
                  className="w-full px-4 py-3 rounded-xl bg-axivare-surface/70 border border-axivare-border text-white text-xs placeholder-axivare-muted focus:outline-none focus:border-axivare-accent custom-scrollbar"
                />
                {errors.coverNote && <p className="text-xs text-axivare-danger">{errors.coverNote}</p>}
              </div>

              <div className="pt-4 border-t border-axivare-border flex items-center justify-between">
                <span className="text-xs text-axivare-muted">
                  AXIVARE is an Equal Opportunity Enterprise Employer
                </span>
                <Button variant="glow" size="md" isLoading={isSubmitting} type="submit" leftIcon={<Sparkles className="w-4 h-4" />}>
                  Submit Application
                </Button>
              </div>
            </form>
          )}
        </Modal>
      )}
    </section>
  );
};
