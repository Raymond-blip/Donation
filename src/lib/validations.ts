import { z } from 'zod'

// ─── Donation form ───────────────────────────────────────────────────────────

export const donationFormSchema = z
  .object({
    frequency: z.enum(['one_time', 'monthly']),
    amount: z.number().min(5, 'Minimum donation is $5'),
    customAmount: z.string().optional(),
    fullName: z
      .string()
      .min(2, 'Full name must be at least 2 characters')
      .max(100),
    email: z.string().email('Please enter a valid email address'),
    phone: z
      .string()
      .regex(
        /^(\+?1\s?)?(\(?\d{3}\)?[\s.-]?)?\d{3}[\s.-]?\d{4}$|^(\+49|0)[1-9]\d{6,12}$/,
        'Please enter a valid US or German phone number',
      )
      .optional()
      .or(z.literal('')),
    campaignId: z.string().uuid().optional().or(z.literal('')),
    isAnonymous: z.boolean(),
    wantsUpdates: z.boolean(),
    agreeToTerms: z.literal(true, {
      error: 'You must agree to the terms to donate',
    }),
  })

export type DonationFormSchema = z.infer<typeof donationFormSchema>

// ─── Contact form ────────────────────────────────────────────────────────────

export const contactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(5, 'Subject must be at least 5 characters').max(200),
  message: z
    .string()
    .min(20, 'Message must be at least 20 characters')
    .max(2000),
})

export type ContactFormSchema = z.infer<typeof contactFormSchema>

// ─── Campaign (admin) ────────────────────────────────────────────────────────

export const campaignSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters').max(200),
  slug: z
    .string()
    .min(3)
    .max(200)
    .regex(/^[a-z0-9-]+$/, 'Slug must contain only lowercase letters, numbers, and hyphens'),
  description: z.string().min(50, 'Description must be at least 50 characters'),
  short_description: z.string().max(300).optional(),
  fundraising_goal: z.number().min(1000, 'Goal must be at least $1,000'),
  featured_image: z.string().url().optional().or(z.literal('')),
  status: z.enum(['draft', 'active', 'completed', 'archived']),
  start_date: z.string().optional(),
  end_date: z.string().optional(),
})

export type CampaignSchema = z.infer<typeof campaignSchema>
