import { z } from 'zod';

export const enquirySchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(120),
  email: z.string().trim().email('Enter a valid email address').max(200),
  phone: z.string().trim().min(7, 'Enter a valid phone number').max(30),
  company: z.string().trim().max(150).optional().default(''),
  jobTitle: z.string().trim().max(120).optional().default(''),
  websiteOrSocial: z.string().trim().max(300).optional().default(''),
  services: z
    .array(z.string().trim().min(1).max(80))
    .min(1, 'Select at least one service')
    .max(10),
  projectType: z.enum(['new', 'existing']).optional().default('new'),
  description: z.string().trim().min(20, 'Tell us a little more (at least 20 characters)').max(3000),
  budgetRange: z.string().trim().max(50).optional().default(''),
  startDate: z
    .string()
    .optional()
    .nullable()
    .transform((v) => (v ? v : null))
    .refine((v) => v === null || !Number.isNaN(Date.parse(v)), 'Invalid start date'),
  deadline: z
    .string()
    .optional()
    .nullable()
    .transform((v) => (v ? v : null))
    .refine((v) => v === null || !Number.isNaN(Date.parse(v)), 'Invalid deadline'),
  referralSource: z.string().trim().max(100).optional().default(''),
  contactMethod: z.enum(['call', 'whatsapp', 'email']).optional().default('email'),
  bestTime: z.string().trim().max(100).optional().default(''),
  briefLink: z
    .string()
    .trim()
    .max(500)
    .optional()
    .default('')
    .refine((v) => v === '' || /^https?:\/\//i.test(v), 'Link must start with http:// or https://'),
  consent: z.literal(true, {
    errorMap: () => ({ message: 'Please consent to being contacted' }),
  }),
});

export const loginSchema = z.object({
  email: z.string().trim().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const updateEnquirySchema = z.object({
  status: z.enum(['New', 'Contacted', 'In Discussion', 'Won', 'Lost']).optional(),
  note: z.string().trim().min(2, 'Note is too short').max(2000).optional(),
});
