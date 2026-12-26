'use client'

import { useState } from 'react'
import { PaymentElement, useElements, useStripe } from '@stripe/react-stripe-js'
import { Loader2, Lock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatMoney, type CurrencyCode } from '@/lib/currency'

interface StripeCardFormProps {
  amount: number
  currency: CurrencyCode
  frequency: 'one_time' | 'monthly'
  onSuccess: () => void
}

export default function StripeCardForm({
  amount,
  currency,
  frequency,
  onSuccess,
}: StripeCardFormProps) {
  const stripe = useStripe()
  const elements = useElements()
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit() {
    if (!stripe || !elements) return

    setProcessing(true)
    setError(null)

    const { error: submitError, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: 'if_required',
    })

    if (submitError) {
      setError(submitError.message ?? 'Payment failed. Please try again.')
      setProcessing(false)
      return
    }

    if (paymentIntent?.status === 'succeeded' || paymentIntent?.status === 'processing') {
      onSuccess()
    } else {
      setError('Payment did not complete. Please try again.')
      setProcessing(false)
    }
  }

  return (
    <div className="space-y-4">
      <PaymentElement options={{ layout: 'tabs' }} />

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <Button type="button" size="xl" className="w-full" onClick={handleSubmit} disabled={!stripe || processing}>
        {processing ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Processing…
          </>
        ) : (
          <>
            <Lock className="w-5 h-5" />
            {frequency === 'monthly'
              ? `Give ${formatMoney(amount, currency)}/month`
              : `Donate ${formatMoney(amount, currency)}`}
          </>
        )}
      </Button>
    </div>
  )
}
