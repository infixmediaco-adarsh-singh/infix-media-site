import { useCallback, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Check, ChevronLeft, Loader2, AlertCircle, PartyPopper } from 'lucide-react';
import {
  step1Schema, step2Schema, step3Schema, step4Schema, FULL_FORM_SCHEMA,
  SERVICE_OPTIONS, BUDGET_OPTIONS, REFERRAL_OPTIONS, type FormValues,
} from '@/lib/formSchema';
import { submitEnquiry } from '@/lib/api';
import { CONTACT } from '@/data/content';

const STEP_SCHEMAS = [step1Schema, step2Schema, step3Schema, step4Schema];
const STEP_LABELS = ['About you', 'Your project', 'Budget & timeline', 'Contact preference'];

const inputCls =
  'w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-ink-dim transition-colors focus:border-violet-neon/70 focus:outline-none';
const errorCls = 'border-red-400/70';
const errMsgCls = 'mt-1.5 flex items-center gap-1 text-xs text-red-300';

function Field({ label, error, required, children }: { label: string; error?: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block font-display text-xs font-semibold uppercase tracking-wider text-ink-dim">
        {label} {required && <span className="text-magenta">*</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={errMsgCls}
            role="alert"
          >
            <AlertCircle size={12} /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function EnquiryForm({ preselected }: { preselected: string[] }) {
  const [step, setStep] = useState(0);
  const [serverError, setServerError] = useState('');
  const [done, setDone] = useState('');
  const [services, setServices] = useState<string[]>(preselected);

  const {
    register,
    handleSubmit,
    trigger,
    getValues,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(FULL_FORM_SCHEMA),
    mode: 'onTouched',
    defaultValues: {
      services: preselected,
      projectType: 'new',
      budgetRange: '',
      contactMethod: 'email',
      consent: false as unknown as true,
    },
  });

  const toggleService = useCallback(
    (s: string) => {
      setServices((prev) => {
        const next = prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s];
        setValue('services', next, { shouldValidate: true });
        return next;
      });
    },
    [setValue]
  );

  const nextStep = async () => {
    const valid = await trigger(Object.keys(STEP_SCHEMAS[step].shape) as (keyof FormValues)[]);
    if (valid) setStep((s) => Math.min(3, s + 1));
  };

  const onSubmit = async (values: FormValues) => {
    setServerError('');
    try {
      const v = values as FormValues;
      await submitEnquiry({
        ...v,
        services,
        startDate: values.startDate || null,
        deadline: values.deadline || null,
        consent: true,
      });
      setDone(v.name);
    } catch (err) {
      const res = (err as { response?: { status?: number; data?: { message?: string; details?: Record<string, string> } } }).response;
      if (res?.status === 429) {
        setServerError('Too many attempts — please try again in a few minutes.');
      } else if (res?.data?.details) {
        setServerError(Object.values(res.data.details)[0]);
      } else {
        setServerError(res?.data?.message || 'Something went wrong. Email us directly at ' + CONTACT.email);
      }
    }
  };

  const descLen = watch('description')?.length ?? 0;

  if (done) {
    return (
      <div className="relative flex min-h-[480px] flex-col items-center justify-center overflow-hidden rounded-3xl glass p-10 text-center">
        {Array.from({ length: 28 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-2 w-2 rounded-full"
            style={{
              left: `${10 + Math.random() * 80}%`,
              top: '60%',
              background: i % 2 ? '#A855F7' : '#E879F9',
            }}
            initial={{ y: 0, opacity: 1, scale: 1 }}
            animate={{ y: -300 - Math.random() * 250, x: (Math.random() - 0.5) * 200, opacity: 0, scale: 0.4, rotate: 180 }}
            transition={{ duration: 1.6 + Math.random(), delay: Math.random() * 0.4, ease: 'easeOut' }}
          />
        ))}
        <PartyPopper size={44} className="text-violet-soft" />
        <h3 className="mt-5 font-display text-3xl font-bold text-white">Thank you, {done}!</h3>
        <p className="mt-3 max-w-sm text-agency-body">
          Our team will reach out within 24 hours. Meanwhile, check your inbox for a confirmation.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="rounded-3xl glass p-7 sm:p-9" noValidate>
      {/* Progress */}
      <div className="flex items-center gap-2">
        {STEP_LABELS.map((label, i) => (
          <div key={label} className="flex-1">
            <div className={`h-1 rounded-full transition-colors duration-500 ${i <= step ? 'bg-gradient-to-r from-violet-electric to-magenta' : 'bg-white/10'}`} />
            <span className={`mt-2 hidden text-[10px] font-semibold uppercase tracking-wider sm:block ${i <= step ? 'text-violet-soft' : 'text-ink-dim/60'}`}>
              {label}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-2 text-right font-display text-xs font-bold text-violet-soft">
        {step + 1} / 4
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -32 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 space-y-5"
        >
          {step === 0 && (
            <>
              <Field label="Full name" required error={errors.name?.message}>
                <input className={`${inputCls} ${errors.name ? errorCls : ''}`} placeholder="Ananya Sharma" {...register('name')} />
              </Field>
              <Field label="Email" required error={errors.email?.message}>
                <input type="email" className={`${inputCls} ${errors.email ? errorCls : ''}`} placeholder="you@brand.com" {...register('email')} />
              </Field>
              <Field label="Phone / WhatsApp" required error={errors.phone?.message}>
                <input type="tel" className={`${inputCls} ${errors.phone ? errorCls : ''}`} placeholder="+91 98765 43210" {...register('phone')} />
              </Field>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Company / Brand">
                  <input className={inputCls} placeholder="Nova Fitness" {...register('company')} />
                </Field>
                <Field label="Job title">
                  <input className={inputCls} placeholder="Founder" {...register('jobTitle')} />
                </Field>
              </div>
              <Field label="Website or Instagram" error={errors.websiteOrSocial?.message}>
                <input className={inputCls} placeholder="novafit.in or @novafit" {...register('websiteOrSocial')} />
              </Field>
            </>
          )}

          {step === 1 && (
            <>
              <Field label="Services needed" required error={errors.services?.message}>
                <div className="flex flex-wrap gap-2">
                  {SERVICE_OPTIONS.map((s) => {
                    const active = services.includes(s);
                    return (
                      <motion.button
                        key={s}
                        type="button"
                        whileTap={{ scale: 0.94 }}
                        onClick={() => toggleService(s)}
                        aria-pressed={active}
                        className={`rounded-full px-4 py-2 font-display text-xs font-semibold transition-all duration-300 ${
                          active
                            ? 'bg-gradient-to-r from-violet-electric to-violet-neon text-white shadow-[0_4px_18px_rgba(124,58,237,0.4)]'
                            : 'border border-white/15 text-agency-body hover:border-violet-neon/50 hover:text-white'
                        }`}
                      >
                        {s}
                      </motion.button>
                    );
                  })}
                </div>
              </Field>
              <Field label="Project description" required error={errors.description?.message}>
                <textarea
                  rows={4}
                  maxLength={3000}
                  className={`${inputCls} resize-none ${errors.description ? errorCls : ''}`}
                  placeholder="What are you building, and what does success look like?"
                  {...register('description')}
                />
                <div className="mt-1 text-right text-[11px] text-ink-dim">{descLen}/3000</div>
              </Field>
              <Field label="Is this a new project or an existing brand?">
                <div className="grid grid-cols-2 gap-3">
                  {(['new', 'existing'] as const).map((t) => (
                    <label
                      key={t}
                      className={`cursor-pointer rounded-xl border px-4 py-3 text-center text-sm font-semibold transition-all ${
                        watch('projectType') === t
                          ? 'border-violet-neon bg-violet-electric/15 text-white'
                          : 'border-white/15 text-agency-body hover:border-white/30'
                      }`}
                    >
                      <input type="radio" value={t} className="sr-only" {...register('projectType')} />
                      {t === 'new' ? 'New project' : 'Existing brand'}
                    </label>
                  ))}
                </div>
              </Field>
            </>
          )}

          {step === 2 && (
            <>
              <Field label="Budget range">
                <div className="flex flex-wrap gap-2">
                  {BUDGET_OPTIONS.map((b) => {
                    const active = watch('budgetRange') === b;
                    return (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setValue('budgetRange', b)}
                        aria-pressed={active}
                        className={`rounded-full px-4 py-2 font-display text-xs font-semibold transition-all ${
                          active
                            ? 'bg-gradient-to-r from-violet-electric to-violet-neon text-white'
                            : 'border border-white/15 text-agency-body hover:border-violet-neon/50 hover:text-white'
                        }`}
                      >
                        {b}
                      </button>
                    );
                  })}
                </div>
              </Field>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Expected start date">
                  <input type="date" className={inputCls} {...register('startDate')} />
                </Field>
                <Field label="Deadline">
                  <input type="date" className={inputCls} {...register('deadline')} />
                </Field>
              </div>
              <Field label="How did you hear about us?">
                <select className={`${inputCls} [&>option]:bg-midnight-soft`} {...register('referralSource')}>
                  <option value="">Choose one…</option>
                  {REFERRAL_OPTIONS.map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </Field>
            </>
          )}

          {step === 3 && (
            <>
              <Field label="Preferred contact method">
                <div className="grid grid-cols-3 gap-3">
                  {(['call', 'whatsapp', 'email'] as const).map((m) => (
                    <label
                      key={m}
                      className={`cursor-pointer rounded-xl border px-2 py-3 text-center text-xs font-semibold capitalize transition-all sm:text-sm ${
                        watch('contactMethod') === m
                          ? 'border-violet-neon bg-violet-electric/15 text-white'
                          : 'border-white/15 text-agency-body hover:border-white/30'
                      }`}
                    >
                      <input type="radio" value={m} className="sr-only" {...register('contactMethod')} />
                      {m}
                    </label>
                  ))}
                </div>
              </Field>
              <Field label="Best time to reach you">
                <input className={inputCls} placeholder="e.g. Weekdays after 4pm" {...register('bestTime')} />
              </Field>
              <Field label="Brief / file link (optional)" error={errors.briefLink?.message}>
                <input className={inputCls} placeholder="https://drive.google.com/…" {...register('briefLink')} />
              </Field>
              <div>
                <label className="flex cursor-pointer items-start gap-3 text-sm text-agency-body">
                  <input
                    type="checkbox"
                    className="mt-1 h-4 w-4 shrink-0 accent-[#A855F7]"
                    {...register('consent', { setValueAs: (v) => v === true || v === 'true' })}
                  />
                  <span>
                    I'm happy for Infix Media to contact me about my enquiry. <span className="text-magenta">*</span>
                  </span>
                </label>
                <AnimatePresence>
                  {errors.consent && (
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={errMsgCls} role="alert">
                      <AlertCircle size={12} /> {errors.consent.message}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </>
          )}
        </motion.div>
      </AnimatePresence>

      {serverError && (
        <div className="mt-5 flex items-start gap-2 rounded-xl border border-red-400/40 bg-red-400/10 px-4 py-3 text-sm text-red-200" role="alert">
          <AlertCircle size={16} className="mt-0.5 shrink-0" /> {serverError}
        </div>
      )}

      <div className="mt-8 flex items-center justify-between gap-4">
        {step > 0 ? (
          <button
            type="button"
            onClick={() => setStep((s) => s - 1)}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 font-display text-sm font-semibold text-agency-body transition-colors hover:border-violet-neon/50 hover:text-white"
          >
            <ChevronLeft size={16} /> Back
          </button>
        ) : (
          <span />
        )}

        {step < 3 ? (
          <button
            type="button"
            onClick={nextStep}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-electric to-violet-neon px-7 py-3 font-display text-sm font-semibold text-white shadow-[0_8px_30px_rgba(124,58,237,0.4)] transition-transform hover:scale-[1.03]"
          >
            Continue <Check size={15} />
          </button>
        ) : (
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-electric via-violet-neon to-magenta px-8 py-3.5 font-display text-sm font-bold text-white shadow-[0_10px_40px_rgba(124,58,237,0.5)] transition-transform hover:scale-[1.03] disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <Loader2 size={16} className="animate-spin" /> Sending…
              </>
            ) : (
              'Send my brief'
            )}
          </button>
        )}
      </div>

      <p className="mt-5 text-center text-xs text-ink-dim">No spam. We reply within 24 hours.</p>
    </form>
  );
}
