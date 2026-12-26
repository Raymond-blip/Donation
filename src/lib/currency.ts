// Display-currency helpers shared by server and client components.
// NOTE: this only affects how amounts are shown to donors. The payment
// gateway wiring in lib/paystack.ts is intentionally left untouched.

export type CurrencyCode = 'USD' | 'EUR'

export const DEFAULT_CURRENCY: CurrencyCode = 'USD'

export const CURRENCIES: Record<
  CurrencyCode,
  { code: CurrencyCode; locale: string; symbol: string }
> = {
  USD: { code: 'USD', locale: 'en-US', symbol: '$' },
  EUR: { code: 'EUR', locale: 'de-DE', symbol: '€' },
}

export function isCurrencyCode(value: unknown): value is CurrencyCode {
  return value === 'USD' || value === 'EUR'
}

/** Format an amount in the given display currency (no decimals). */
export function formatMoney(
  amount: number,
  currency: CurrencyCode = DEFAULT_CURRENCY,
): string {
  const { locale } = CURRENCIES[currency]
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

/** Symbol used by inline inputs (e.g. the custom-amount field). */
export function currencySymbol(currency: CurrencyCode = DEFAULT_CURRENCY): string {
  return CURRENCIES[currency].symbol
}
