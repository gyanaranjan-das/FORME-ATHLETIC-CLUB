import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import {
  contactSchema,
  FITNESS_GOALS,
  MEMBERSHIP_OPTIONS,
} from '../../utils/validation';
import { Button } from '../common/Button';

export function ContactForm({ selectedPlan }) {
  const [submitState, setSubmitState] = useState('idle'); // idle | loading | success | error

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      fitnessGoal: '',
      membershipInterest: selectedPlan || 'Not decided',
      message: '',
    },
  });

  useEffect(() => {
    if (selectedPlan) {
      setValue('membershipInterest', selectedPlan);
    }
  }, [selectedPlan, setValue]);

  const onSubmit = async () => {
    setSubmitState('loading');
    // Simulated frontend-only submission delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSubmitState('success');
    reset({
      fullName: '',
      email: '',
      phone: '',
      fitnessGoal: '',
      membershipInterest: selectedPlan || 'Not decided',
      message: '',
    });
  };

  const inputBase =
    'w-full bg-transparent border border-[#DFDED6] rounded-[2px] px-4 py-3 text-sm text-[#171916] placeholder:text-[#A5A49E] focus:border-[#171916] focus:outline-none transition-colors';

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-6 bg-[#F4F3EE] border border-[#DFDED6] p-6 sm:p-10 rounded-[4px]"
    >
      {submitState === 'success' && (
        <div
          role="status"
          className="flex items-start gap-3 bg-[#171916] text-[#F4F3EE] p-4 rounded-[2px] border border-[#C5F467]"
        >
          <CheckCircle2
            className="w-5 h-5 text-[#C5F467] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="space-y-1">
            <p className="font-display text-sm font-semibold uppercase tracking-wide text-[#C5F467]">
              Enquiry Received (Demo)
            </p>
            <p className="text-xs sm:text-sm text-[#A5A49E] leading-relaxed">
              Thank you for reaching out to FORME Athletic Club. Your introductory session request has been validated. Note: this is a frontend demonstration without backend delivery.
            </p>
          </div>
        </div>
      )}

      {submitState === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-3 bg-red-950 text-[#F4F3EE] p-4 rounded-[2px]"
        >
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm">
            Something went wrong while submitting. Please check your details and try again.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Full Name */}
        <div className="space-y-2">
          <label htmlFor="fullName" className="block font-mono-label text-xs text-[#171916]">
            Full Name <span className="text-[#777870]">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            placeholder="Alex Mercer"
            aria-invalid={Boolean(errors.fullName)}
            {...register('fullName')}
            className={inputBase}
          />
          {errors.fullName && (
            <p role="alert" className="text-xs text-red-700 font-medium">
              {errors.fullName.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-2">
          <label htmlFor="email" className="block font-mono-label text-xs text-[#171916]">
            Email <span className="text-[#777870]">*</span>
          </label>
          <input
            id="email"
            type="email"
            placeholder="alex@domain.com"
            aria-invalid={Boolean(errors.email)}
            {...register('email')}
            className={inputBase}
          />
          {errors.email && (
            <p role="alert" className="text-xs text-red-700 font-medium">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Phone */}
        <div className="space-y-2">
          <label htmlFor="phone" className="block font-mono-label text-xs text-[#171916]">
            Phone <span className="text-[#A5A49E]">(Optional)</span>
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="+91 98200 00000"
            aria-invalid={Boolean(errors.phone)}
            {...register('phone')}
            className={inputBase}
          />
          {errors.phone && (
            <p role="alert" className="text-xs text-red-700 font-medium">
              {errors.phone.message}
            </p>
          )}
        </div>

        {/* Fitness Goal */}
        <div className="space-y-2">
          <label htmlFor="fitnessGoal" className="block font-mono-label text-xs text-[#171916]">
            Fitness Goal <span className="text-[#777870]">*</span>
          </label>
          <select
            id="fitnessGoal"
            aria-invalid={Boolean(errors.fitnessGoal)}
            {...register('fitnessGoal')}
            className={`${inputBase} bg-[#F4F3EE]`}
          >
            <option value="">Select primary goal</option>
            {FITNESS_GOALS.map((goal) => (
              <option key={goal} value={goal}>
                {goal}
              </option>
            ))}
          </select>
          {errors.fitnessGoal && (
            <p role="alert" className="text-xs text-red-700 font-medium">
              {errors.fitnessGoal.message}
            </p>
          )}
        </div>
      </div>

      {/* Membership Interest */}
      <div className="space-y-2">
        <label htmlFor="membershipInterest" className="block font-mono-label text-xs text-[#171916]">
          Membership Interest <span className="text-[#A5A49E]">(Optional)</span>
        </label>
        <select
          id="membershipInterest"
          {...register('membershipInterest')}
          className={`${inputBase} bg-[#F4F3EE]`}
        >
          {MEMBERSHIP_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div className="space-y-2">
        <label htmlFor="message" className="block font-mono-label text-xs text-[#171916]">
          Message <span className="text-[#A5A49E]">(Optional)</span>
        </label>
        <textarea
          id="message"
          rows={4}
          placeholder="Tell us about your training background, schedule, or goals..."
          aria-invalid={Boolean(errors.message)}
          {...register('message')}
          className={inputBase}
        />
        {errors.message && (
          <p role="alert" className="text-xs text-red-700 font-medium">
            {errors.message.message}
          </p>
        )}
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={submitState === 'loading'}
          className="w-full sm:w-auto"
        >
          {submitState === 'loading' ? 'SUBMITTING...' : 'REQUEST INTRO SESSION'}
        </Button>
        <span className="font-mono-label text-[11px] text-[#777870]">
          CLIENT-SIDE DEMO — NO DATA TRANSMITTED
        </span>
      </div>
    </form>
  );
}
