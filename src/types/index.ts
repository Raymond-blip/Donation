// ─── Database row types ────────────────────────────────────────────────────

export type UserRole = 'donor' | 'admin' | 'super_admin'
export type CampaignStatus = 'draft' | 'active' | 'completed' | 'archived'
export type DonationType = 'one_time' | 'monthly'
export type PaymentStatus = 'pending' | 'success' | 'failed' | 'cancelled'
export type SubscriptionStatus = 'active' | 'cancelled' | 'failed' | 'paused'
export type Currency = 'NGN'

export interface Profile {
  id: string
  full_name: string | null
  email: string
  phone: string | null
  role: UserRole
  created_at: string
  updated_at: string
}

export interface Campaign {
  id: string
  title: string
  slug: string
  description: string
  short_description: string | null
  featured_image: string | null
  fundraising_goal: number
  amount_raised: number
  supporter_count: number
  status: CampaignStatus
  start_date: string | null
  end_date: string | null
  created_at: string
  updated_at: string
}

export interface Donation {
  id: string
  donor_id: string | null
  campaign_id: string | null
  donor_name: string
  donor_email: string
  amount: number
  currency: Currency
  donation_type: DonationType
  payment_reference: string
  payment_status: PaymentStatus
  is_anonymous: boolean
  wants_updates: boolean
  created_at: string
  campaign?: Pick<Campaign, 'id' | 'title' | 'slug'>
}

export interface Subscription {
  id: string
  donor_id: string | null
  campaign_id: string | null
  donor_name: string
  donor_email: string
  amount: number
  currency: Currency
  paystack_customer_code: string | null
  paystack_subscription_code: string | null
  plan_code: string | null
  subscription_status: SubscriptionStatus
  next_payment_date: string | null
  created_at: string
  updated_at: string
  campaign?: Pick<Campaign, 'id' | 'title' | 'slug'>
}

export interface Payment {
  id: string
  donation_id: string | null
  subscription_id: string | null
  payment_reference: string
  amount: number
  currency: Currency
  payment_status: PaymentStatus
  gateway: string
  gateway_transaction_id: string | null
  paid_at: string | null
  created_at: string
}

export interface WebhookEvent {
  id: string
  event_id: string
  event_type: string
  processed_at: string | null
  processing_status: 'pending' | 'processed' | 'failed'
  created_at: string
}

// ─── Form / UI types ────────────────────────────────────────────────────────

export type DonationFrequency = 'one_time' | 'monthly'

export const PRESET_AMOUNTS = [25, 50, 100, 250, 500] as const
export type PresetAmount = (typeof PRESET_AMOUNTS)[number]

export interface DonationFormValues {
  frequency: DonationFrequency
  amount: number
  customAmount: string
  fullName: string
  email: string
  phone?: string
  campaignId?: string
  isAnonymous: boolean
  wantsUpdates: boolean
  agreeToTerms: boolean
}

// ─── API response wrappers ───────────────────────────────────────────────────

export interface ApiSuccess<T> {
  success: true
  data: T
}

export interface ApiError {
  success: false
  error: string
  code?: string
}

export type ApiResult<T> = ApiSuccess<T> | ApiError

// ─── Stats / analytics ───────────────────────────────────────────────────────

export interface DonationStats {
  totalRaised: number
  donorCount: number
  campaignCount: number
  beneficiaryCount: number
}
