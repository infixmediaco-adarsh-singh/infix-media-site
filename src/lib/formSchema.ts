import { z } from 'zod';

export const SERVICE_OPTIONS = [
  'Branding', 'Video', 'Social Media', 'Ads', 'Web Design', 'Influencer', 'Photography', 'Other',
] as const;

export const BUDGET_OPTIONS = ['<₹50k', '₹50k–1L', '₹1L–5L', '₹5L+', 'Not sure'] as const;

export const REFERRAL_OPTIONS = [
  'Google search', 'Instagram', 'LinkedIn', 'Referral from a friend', 'Saw your work', 'Other',
] as const;

export const step1Schema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name'),
  email: z.string().trim().email('Enter a valid email address'),
  phone: z.string().trim().min(7, 'Enter a valid phone / WhatsApp number'),
  company: z.string().trim().max(150).optional(),
  jobTitle: z.string().trim().max(120).optional(),
  websiteOrSocial: z.string().trim().max(300).optional(),
});

export const step2Schema = z.object({
  services: z.array(z.string()).min(1, 'Pick at least one service'),
  description: z.string().trim().min(20, 'A little more detail helps us reply faster (20+ chars)').max(3000),
  projectType: z.enum(['new', 'existing']),
});

export const step3Schema = z.object({
  budgetRange: z.string().optional(),
  startDate: z.string().optional(),
  deadline: z.string().optional(),
  referralSource: z.string().optional(),
});

export const step4Schema = z.object({
  contactMethod: z.enum(['call', 'whatsapp', 'email']),
  bestTime: z.string().trim().max(100).optional(),
  briefLink: z
    .string()
    .trim()
    .max(500)
    .optional()
    .refine((v) => !v || /^https?:\/\//i.test(v), 'Link must start with http:// or https://'),
  consent: z.literal(true, { message: 'We need your consent to contact you' }),
});

export const FULL_FORM_SCHEMA = step1Schema.merge(step2Schema).merge(step3Schema).merge(step4Schema);

export type FormValues = z.infer<typeof FULL_FORM_SCHEMA>;
