'use client'

import { cn } from '@/lib/utils'
import { useCurrency } from '@/components/currency/CurrencyProvider'
import type { CurrencyCode } from '@/lib/currency'

const OPTIONS: CurrencyCode[] = ['USD', 'EUR']

export default function CurrencySwitcher({
  variant = 'auto',
}: {
  variant?: 'auto' | 'light'
}) {
  const { currency, setCurrency } = useCurrency()

  return (
    <div
      className={cn(
        'inline-flex items-center rounded-lg p-0.5 text-xs font-semibold',
        variant === 'light' ? 'bg-white/15' : 'bg-black/5',
      )}
      role="group"
      aria-label="Display currency"
    >
      {OPTIONS.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setCurrency(code)}
          aria-pressed={currency === code}
          className={cn(
            'px-2.5 py-1 rounded-md transition-colors',
            currency === code
              ? 'bg-white text-[#153D35] shadow-sm'
              : variant === 'light'
                ? 'text-white/80 hover:text-white'
                : 'text-[#6b7675] hover:text-[#153D35]',
          )}
        >
          {code}
        </button>
      ))}
    </div>
  )
}
