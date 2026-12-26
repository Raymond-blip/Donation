'use client'

import React, { useState, useMemo, use, type FormEvent } from 'react'
import { loadStripe, type StripeElementsOptions } from '@stripe/stripe-js'
import { Elements } from '@stripe/react-stripe-js'
import { toast } from 'sonner'
import {
  Heart,
  User,
  Mail,
  ArrowRight,
  Loader2,
  RefreshCcw,
  Info,
  CreditCard,
  Lock,
  CheckCircle2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { cn } from '@/lib/utils'
import { formatMoney, currencySymbol } from '@/lib/currency'
import { useCurrency } from '@/components/currency/CurrencyProvider'
import { PRESET_AMOUNTS } from '@/types'
import { createDonationIntent } from '@/app/actions/donations'
import StripeCardForm from './StripeCardForm'

const PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY

const stripeAppearance: StripeElementsOptions['appearance'] = {
  theme: 'stripe',
  variables: { colorPrimary: '#153D35', borderRadius: '10px' },
}

interface DonationFormProps {
  searchParams: Promise<{ frequency?: string; campaign?: string; amount?: string }>
}

function formatCardNumber(value: string) {
  return value
    .replace(/\D/g, '')
    .slice(0, 19)
    .replace(/(.{4})/g, '$1 ')
    .trim()
}

function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 4)
  return digits.length <= 2 ? digits : `${digits.slice(0, 2)}/${digits.slice(2)}`
}

export default function DonationForm({ searchParams }: DonationFormProps) {
  const params = use(searchParams)
  const { currency } = useCurrency()

  const stripePromise = useMemo(
    () => (PUBLISHABLE_KEY?.startsWith('pk_') ? loadStripe(PUBLISHABLE_KEY) : null),
    [],
  )

  const [frequency, setFrequency] = useState<'one_time' | 'monthly'>(
    params.frequency === 'monthly' ? 'monthly' : 'one_time',
  )
  const [amount, setAmount] = useState(params.amount ? Number(params.amount) : 50)
  const [customVisible, setCustomVisible] = useState(false)
  const [customAmount, setCustomAmount] = useState('')

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [isAnonymous, setIsAnonymous] = useState(false)
  const [wantsUpdates, setWantsUpdates] = useState(true)
  const [agreeToTerms, setAgreeToTerms] = useState(false)

  const [cardNumber, setCardNumber] = useState('')
  const [cardExpiry, setCardExpiry] = useState('')
  const [cardCvc, setCardCvc] = useState('')

  const [phase, setPhase] = useState<'edit' | 'pay' | 'done'>('edit')
  const [clientSecret, setClientSecret] = useState<string | null>(null)
  const [forceDemo, setForceDemo] = useState(false)
  const [loading, setLoading] = useState(false)

  // No Stripe publishable key → the whole checkout runs in demo mode.
  const demoMode = !stripePromise
  const usingDemo = demoMode || forceDemo
  const amountValid = amount >= 5

  function selectAmount(value: number) {
    setAmount(value)
    setCustomAmount('')
    setCustomVisible(false)
  }

  function handleCustomAmountChange(value: string) {
    const digits = value.replace(/\D/g, '')
    setCustomAmount(digits)
    const val = Number(digits)
    if (val >= 5) setAmount(val)
  }

  function validateDetails(): string | null {
    if (!amountValid) return `Please choose an amount of at least $5.`
    if (fullName.trim().length < 2) return 'Please enter your full name.'
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return 'Please enter a valid email address.'
    if (!agreeToTerms) return 'Please agree to the terms to continue.'
    return null
  }

  function validateCard(): string | null {
    if (cardNumber.replace(/\D/g, '').length < 15) return 'Please enter a valid card number.'
    if (!/^\d{2}\/\d{2}$/.test(cardExpiry)) return 'Please enter the card expiry (MM/YY).'
    if (cardCvc.length < 3) return 'Please enter the card CVC.'
    return null
  }

  function reset() {
    setPhase('edit')
    setClientSecret(null)
    setForceDemo(false)
    setCardNumber('')
    setCardExpiry('')
    setCardCvc('')
  }

  async function handleDemoSubmit() {
    const detailError = validateDetails()
    if (detailError) {
      toast.error(detailError)
      return
    }
    const cardError = validateCard()
    if (cardError) {
      toast.error(cardError)
      return
    }
    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1400))
    setLoading(false)
    setPhase('done')
    toast.success('Donation complete — thank you!')
  }

  async function handleContinue() {
    const detailError = validateDetails()
    if (detailError) {
      toast.error(detailError)
      return
    }
    setLoading(true)
    const result = await createDonationIntent({
      frequency,
      amount,
      customAmount,
      fullName,
      email,
      phone: '',
      campaignId: params.campaign ?? '',
      isAnonymous,
      wantsUpdates,
      agreeToTerms: true,
      currency,
    })
    setLoading(false)

    if (!result.success) {
      toast.error(result.error)
      return
    }
    if (result.data.demo) {
      setForceDemo(true)
      toast.info('Stripe keys aren’t set yet — continuing in test mode.')
      return
    }
    setClientSecret(result.data.clientSecret)
    setPhase('pay')
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (usingDemo) {
      void handleDemoSubmit()
    } else {
      void handleContinue()
    }
  }

  // ── Success state ─────────────────────────────────────────────────────────
  if (phase === 'done') {
    const firstName = isAnonymous ? 'friend' : fullName.trim().split(' ')[0]
    return (
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-[#e2e8e4] text-center">
        <div className="w-16 h-16 rounded-full bg-[#E8EFE9] flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-8 h-8 text-[#153D35]" />
        </div>
        <h2 className="text-2xl font-bold text-[#252B29] mb-2">Thank you, {firstName}!</h2>
        <p className="text-[#6b7675] mb-1">
          Your {frequency === 'monthly' ? 'monthly ' : ''}gift of{' '}
          <strong className="text-[#153D35]">{formatMoney(amount, currency)}</strong>{' '}
          {usingDemo ? 'was recorded in test mode.' : 'was received.'}
        </p>
        <p className="text-sm text-[#6b7675] mb-6">A receipt will be sent to {email}.</p>
        <Button variant="outline" onClick={reset}>
          Make another donation
        </Button>
      </div>
    )
  }

  const isPreset = (PRESET_AMOUNTS as readonly number[]).includes(amount)
  const realPayPhase = !usingDemo && phase === 'pay' && !!clientSecret

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {/* ── Frequency toggle ──────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#e2e8e4]">
        <h2 className="font-semibold text-[#252B29] mb-4">Donation frequency</h2>
        <div className="grid grid-cols-2 gap-3">
          {(['one_time', 'monthly'] as const).map((freq) => (
            <button
              key={freq}
              type="button"
              onClick={() => setFrequency(freq)}
              className={cn(
                'flex flex-col items-center gap-1 p-4 rounded-xl border-2 transition-all',
                frequency === freq
                  ? 'border-[#153D35] bg-[#E8EFE9]'
                  : 'border-[#e2e8e4] bg-white hover:border-[#B8DCC9]',
              )}
            >
              {freq === 'one_time' ? (
                <Heart className={cn('w-5 h-5', frequency === freq ? 'text-[#153D35]' : 'text-[#6b7675]')} />
              ) : (
                <RefreshCcw className={cn('w-5 h-5', frequency === freq ? 'text-[#153D35]' : 'text-[#6b7675]')} />
              )}
              <span className={cn('font-semibold text-sm', frequency === freq ? 'text-[#153D35]' : 'text-[#252B29]')}>
                {freq === 'one_time' ? 'Give once' : 'Give monthly'}
              </span>
              {freq === 'monthly' && <span className="text-xs text-[#6b7675]">Cancel anytime</span>}
            </button>
          ))}
        </div>
      </div>

      {/* ── Amount selector ───────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#e2e8e4]">
        <h2 className="font-semibold text-[#252B29] mb-4">Select amount</h2>
        <div className="grid grid-cols-3 gap-3 mb-3">
          {PRESET_AMOUNTS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => selectAmount(preset)}
              className={cn(
                'py-3 px-2 rounded-xl border-2 font-semibold text-sm transition-all',
                amount === preset && !customVisible
                  ? 'border-[#153D35] bg-[#153D35] text-white'
                  : 'border-[#e2e8e4] text-[#252B29] hover:border-[#B8DCC9]',
              )}
            >
              {formatMoney(preset, currency)}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setCustomVisible(true)}
            className={cn(
              'py-3 px-2 rounded-xl border-2 font-semibold text-sm transition-all',
              customVisible
                ? 'border-[#153D35] bg-[#153D35] text-white'
                : 'border-[#e2e8e4] text-[#252B29] hover:border-[#B8DCC9]',
            )}
          >
            Custom
          </button>
        </div>

        {customVisible && (
          <div className="mt-3">
            <Label htmlFor="customAmount" className="mb-1.5 block">Enter amount</Label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6b7675] font-semibold">
                {currencySymbol(currency)}
              </span>
              <Input
                id="customAmount"
                value={customAmount}
                onChange={(e) => handleCustomAmountChange(e.target.value)}
                placeholder="e.g. 75"
                className="pl-8"
                inputMode="numeric"
              />
            </div>
          </div>
        )}

        {!isPreset && customVisible && amount < 5 && (
          <p className="text-red-500 text-xs mt-2">Minimum donation is $5.</p>
        )}

        {amountValid && (
          <div className="mt-4 p-4 bg-[#E8EFE9] rounded-xl flex items-start gap-3">
            <Info className="w-4 h-4 text-[#153D35] mt-0.5 shrink-0" />
            <p className="text-sm text-[#252B29]">
              You are donating <strong>{formatMoney(amount, currency)}</strong>
              {frequency === 'monthly' ? (
                <>
                  {' '}<strong>every month</strong>. You can cancel anytime.
                </>
              ) : (
                ' as a one-time gift.'
              )}
            </p>
          </div>
        )}
      </div>

      {/* ── Donor details ─────────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#e2e8e4]">
        <h2 className="font-semibold text-[#252B29] mb-4">Your details</h2>
        <div className="space-y-4">
          <div>
            <Label htmlFor="fullName" className="mb-1.5 block">Full name *</Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7675]" />
              <Input
                id="fullName"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Jordan Avery"
                className="pl-10"
                autoComplete="name"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="email" className="mb-1.5 block">Email address *</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7675]" />
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jordan@example.com"
                className="pl-10"
                autoComplete="email"
              />
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <div className="flex items-start gap-3">
              <Checkbox id="isAnonymous" checked={isAnonymous} onCheckedChange={(v) => setIsAnonymous(Boolean(v))} />
              <Label htmlFor="isAnonymous" className="text-sm font-normal leading-relaxed cursor-pointer">
                Make my donation anonymous (your name won&apos;t be shown publicly)
              </Label>
            </div>
            <div className="flex items-start gap-3">
              <Checkbox id="wantsUpdates" checked={wantsUpdates} onCheckedChange={(v) => setWantsUpdates(Boolean(v))} />
              <Label htmlFor="wantsUpdates" className="text-sm font-normal leading-relaxed cursor-pointer">
                Send me updates about how my donation is being used
              </Label>
            </div>
            <div className="flex items-start gap-3">
              <Checkbox id="agreeToTerms" checked={agreeToTerms} onCheckedChange={(v) => setAgreeToTerms(Boolean(v))} />
              <Label htmlFor="agreeToTerms" className="text-sm font-normal leading-relaxed cursor-pointer">
                I agree to the{' '}
                <a href="/terms" className="text-[#153D35] underline" target="_blank">Terms of Service</a>
                {' '}and{' '}
                <a href="/privacy" className="text-[#153D35] underline" target="_blank">Privacy Policy</a>
                {frequency === 'monthly' && (
                  <>, and I authorise Kindora to charge my card <strong>{formatMoney(amount, currency)}</strong> every month until I cancel</>
                )}
                . *
              </Label>
            </div>
          </div>
        </div>
      </div>

      {/* ── Card details ──────────────────────────────────────────────── */}
      {amountValid && (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#e2e8e4]">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-[#252B29]">Card details</h2>
            <span className="inline-flex items-center gap-1 text-xs text-[#6b7675]">
              <Lock className="w-3 h-3" /> Secure
            </span>
          </div>

          {usingDemo ? (
            <div className="space-y-4">
              <div className="flex items-start gap-2 rounded-xl bg-[#F8F8F4] border border-[#e2e8e4] p-3">
                <Info className="w-4 h-4 text-[#153D35] mt-0.5 shrink-0" />
                <p className="text-xs text-[#6b7675]">
                  Test mode — no real charge is made. Try 4242 4242 4242 4242, any future expiry and any CVC.
                </p>
              </div>

              <div>
                <Label htmlFor="cardNumber" className="mb-1.5 block">Card number</Label>
                <div className="relative">
                  <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7675]" />
                  <Input
                    id="cardNumber"
                    inputMode="numeric"
                    autoComplete="cc-number"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                    placeholder="1234 5678 9012 3456"
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="cardExpiry" className="mb-1.5 block">Expiry</Label>
                  <Input
                    id="cardExpiry"
                    inputMode="numeric"
                    autoComplete="cc-exp"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                    placeholder="MM/YY"
                  />
                </div>
                <div>
                  <Label htmlFor="cardCvc" className="mb-1.5 block">CVC</Label>
                  <Input
                    id="cardCvc"
                    inputMode="numeric"
                    autoComplete="cc-csc"
                    value={cardCvc}
                    onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    placeholder="123"
                  />
                </div>
              </div>
            </div>
          ) : realPayPhase ? (
            <Elements
              stripe={stripePromise}
              options={{ clientSecret: clientSecret as string, appearance: stripeAppearance }}
            >
              <StripeCardForm
                amount={amount}
                currency={currency}
                frequency={frequency}
                onSuccess={() => setPhase('done')}
              />
            </Elements>
          ) : (
            <p className="text-sm text-[#6b7675]">
              You&apos;ll enter your card details in the next step. No account needed.
            </p>
          )}
        </div>
      )}

      {/* ── Submit ────────────────────────────────────────────────────── */}
      {!realPayPhase && (
        <>
          <Button type="submit" size="xl" className="w-full" disabled={loading || amount < 5}>
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                {usingDemo ? 'Processing…' : 'Starting secure checkout…'}
              </>
            ) : usingDemo ? (
              <>
                <Heart className="w-5 h-5 fill-white" />
                {frequency === 'monthly'
                  ? `Give ${formatMoney(amount, currency)}/month`
                  : `Donate ${formatMoney(amount, currency)}`}
                <ArrowRight className="w-5 h-5" />
              </>
            ) : (
              <>
                <Lock className="w-5 h-5" />
                Continue to secure payment
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </Button>

          <p className="text-center text-xs text-[#6b7675]">
            Payments are secured with bank-level encryption. Kindora never stores your card details.
          </p>
        </>
      )}
    </form>
  )
}
