'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Cpu, Cloud } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Container } from '@/components/ui/Container';

export function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
      {/* Background Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />

      <Container className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6 max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2">
            <Badge variant="brand" className="px-3 py-1 text-sm">
              Enterprise Software Engineering Platform
            </Badge>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            Architecting <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-blue-600 to-indigo-600 dark:from-brand-400 dark:via-blue-400 dark:to-indigo-400">Mission-Critical</span> Digital Products
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Axivare engineers high-performance enterprise systems, cloud-native backend platforms, and intelligent AI solutions built for modern business scale.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button variant="primary" size="lg" className="w-full sm:w-auto gap-2" asChild>
              <Link href="/contact">
                Explore Enterprise Solutions <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="secondary" size="lg" className="w-full sm:w-auto" asChild>
              <Link href="/projects">View Case Studies</Link>
            </Button>
          </div>

          <div className="pt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto border-t border-slate-200 dark:border-slate-800/80">
            <div className="flex items-center justify-center gap-3 text-slate-700 dark:text-slate-300 text-sm font-medium">
              <ShieldCheck className="h-5 w-5 text-brand-600 dark:text-brand-400" />
              <span>SOC2 & ISO 27001 Ready</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-slate-700 dark:text-slate-300 text-sm font-medium">
              <Cloud className="h-5 w-5 text-brand-600 dark:text-brand-400" />
              <span>Multi-Cloud Resiliency</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-slate-700 dark:text-slate-300 text-sm font-medium">
              <Cpu className="h-5 w-5 text-brand-600 dark:text-brand-400" />
              <span>AI-Driven Automation</span>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
