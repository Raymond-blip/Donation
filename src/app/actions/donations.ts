'use server'

import { getStripe, isStripeConfigured } from '@/lib/stripe'
import { isCurrencyCode, type CurrencyCode } from '@/lib/currency'
import { donationFormSchema, type DonationFormSchema } from '@/lib/validations'
import type { ApiResult } from '@/types'

export interface DonationIntentInput extends DonationFormSchema {
  currency: CurrencyCode
}

export interface DonationIntentResult {
  /** Present only when Stripe is configured (real payments). */
  clientSecret: string | null
  /** True when running without Stripe keys — card details are simulated. */
  demo: boolean
  amount: number
  currency: CurrencyCode
}

/**
 * Starts a donation payment. No account or sign-up is required — the donor
 * only provides an amount, an email and card details.
 */
export async function createDonationIntent(
  input: DonationIntentInput,
): Promise<ApiResult<DonationIntentResult>> {
  const parsed = donationFormSchema.safeParse(input)
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? 'Invalid input' }
  }

  const data = parsed.data
  const currency: CurrencyCode = isCurrencyCode(input.currency) ? input.currency : 'USD'
  const amount = data.amount

  // No keys yet → let the on-page checkout run in demo (simulated) mode.
  if (!isStripeConfigured()) {
    return { success: true, data: { clientSecret: null, demo: true, amount, currency } }
  }

  try {
    const intent = await getStripe().paymentIntents.create({
      amount: Math.round(amount * 100), // Stripe uses the smallest currency unit
      currency: currency.toLowerCase(),
      automatic_payment_methods: { enabled: true },
      description: `Kindora ${data.frequency === 'monthly' ? 'monthly' : 'one-time'} donation`,
      receipt_email: data.email,
      metadata: {
        donor_name: data.isAnonymous ? 'Anonymous' : data.fullName,
        donor_email: data.email,
        frequency: data.frequency,
        campaign_id: data.campaignId || '',
      },
    })

    if (!intent.client_secret) {
      return { success: false, error: 'Could not start the payment. Please try again.' }
    }

    return {
      success: true,
      data: { clientSecret: intent.client_secret, demo: false, amount, currency },
    }
  } catch (err) {
    console.error('Stripe payment intent error:', err)
    return { success: false, error: 'Could not start the payment. Please try again.' }
  }
}
