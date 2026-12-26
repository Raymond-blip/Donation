import 'server-only'
import Stripe from 'stripe'

/**
 * Stripe is optional. When no secret key is configured the site runs in
 * "demo mode": the checkout still shows the card fields on the page, but no
 * real charge is made. Add real keys to .env.local to take live payments.
 */
export function isStripeConfigured(): boolean {
  const key = process.env.STRIPE_SECRET_KEY
  // Accept both a standard secret key (sk_) and a restricted key (rk_).
  return typeof key === 'string' && (key.startsWith('sk_') || key.startsWith('rk_'))
}

let client: Stripe | null = null

export function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY
  if (!key) throw new Error('STRIPE_SECRET_KEY is not configured')
  if (!client) client = new Stripe(key)
  return client
}
