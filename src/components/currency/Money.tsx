'use client'

import { formatMoney } from '@/lib/currency'
import { useCurrency } from '@/components/currency/CurrencyProvider'

/** Renders a money amount in the donor's selected display currency. */
export default function Money({
  amount,
  className,
}: {
  amount: number
  className?: string
}) {
  const { currency } = useCurrency()
  return <span className={className}>{formatMoney(amount, currency)}</span>
}
