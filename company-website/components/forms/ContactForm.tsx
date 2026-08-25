'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ContactSchema, ContactInput, ServiceCategory } from '@axivare/shared';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(ContactSchema),
  });

  const onSubmit = async (data: ContactInput) => {
    setIsSubmitting(true);
    try {
      // API call placeholder using contact.service
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setIsSuccess(true);
      reset();
    } catch {
      // Error handling
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-lg mx-auto bg-white dark:bg-slate-900/60 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
      {isSuccess && (
        <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm">
          Thank you! Your message has been received. Our team will contact you shortly.
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="Full Name *" placeholder="John Doe" error={errors.fullName?.message} {...register('fullName')} />
        <Input label="Email Address *" type="email" placeholder="john@company.com" error={errors.email?.message} {...register('email')} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="Company Name" placeholder="Axivare Enterprise" error={errors.companyName?.message} {...register('companyName')} />
        <Input label="Phone Number" placeholder="+1 (555) 000-0000" error={errors.phoneNumber?.message} {...register('phoneNumber')} />
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Service Category</label>
        <select
          {...register('serviceCategory')}
          className="flex h-10 w-full rounded-lg border border-slate-300 bg-white dark:border-slate-800 dark:bg-slate-900/80 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:border-brand-500 focus:outline-none"
        >
          <option value="">Select Service...</option>
          {Object.values(ServiceCategory).map((cat) => (
            <option key={cat} value={cat}>
              {cat.replace('_', ' ')}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Message *</label>
        <textarea
          rows={4}
          placeholder="Tell us about your project requirements..."
          {...register('message')}
          className="flex w-full rounded-lg border border-slate-300 bg-white dark:border-slate-800 dark:bg-slate-900/80 p-3 text-sm text-slate-900 dark:text-slate-100 focus:border-brand-500 focus:outline-none"
        />
        {errors.message && <p className="text-xs text-rose-500 dark:text-rose-400 font-medium">{errors.message.message}</p>}
      </div>

      <Button type="submit" variant="primary" size="lg" className="w-full" isLoading={isSubmitting}>
        Submit Inquiry
      </Button>
    </form>
  );
}
