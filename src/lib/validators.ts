import { z } from 'zod';

export const contactFormSchema = z
  .object({
    inquiryType: z.enum(['quotation', 'inquiry']),
    fullName: z.string().trim().min(2, 'Full name is required').max(100),
    company: z.string().trim().min(2, 'Company name is required').max(120),
    email: z.string().trim().email('Enter a valid business email'),
    phone: z
      .string()
      .trim()
      .min(7, 'Enter a valid phone number')
      .max(25)
      .optional()
      .or(z.literal('')),
    productInterest: z.string().trim().max(150).optional().or(z.literal('')),
    quantity: z.string().trim().max(60).optional().or(z.literal('')),
    tolerance: z.string().trim().max(60).optional().or(z.literal('')),
    subject: z.string().trim().min(3, 'Subject is required').max(150),
    message: z
      .string()
      .trim()
      .min(10, 'Please provide at least 10 characters of technical detail')
      .max(2000),
    humanVerified: z.boolean().refine((val) => val, {
      message: 'Please confirm this is a genuine business inquiry',
    }),
    // Honeypot field for automated spam bots
    website: z.string().max(0).optional().or(z.literal('')),
  })
  .superRefine((data, ctx) => {
    if (data.inquiryType === 'quotation' && !data.productInterest?.trim()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['productInterest'],
        message: 'Specify the component or system for your quotation',
      });
    }
  });

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const inquiryFormSchema = contactFormSchema;
export type InquiryFormValues = ContactFormValues;
