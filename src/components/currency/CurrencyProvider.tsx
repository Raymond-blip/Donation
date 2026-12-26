'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import {
  DEFAULT_CURRENCY,
  isCurrencyCode,
  type CurrencyCode,
} from '@/lib/currency'

const STORAGE_KEY = 'kindora_currency'

interface CurrencyContextValue {
  currency: CurrencyCode
  setCurrency: (code: CurrencyCode) => void
}

const CurrencyContext = createContext<CurrencyContextValue>({
  currency: DEFAULT_CURRENCY,
  setCurrency: () => {},
})

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>(DEFAULT_CURRENCY)

  // Read the saved preference after mount so the server and first client
  // render stay identical (avoids a hydration mismatch).
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY)
      if (isCurrencyCode(stored)) setCurrencyState(stored)
    } catch {
      // ignore storage access errors
    }
  }, [])

  function setCurrency(code: CurrencyCode) {
    setCurrencyState(code)
    try {
      window.localStorage.setItem(STORAGE_KEY, code)
    } catch {
      // ignore storage access errors
    }
  }

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency }}>
      {children}
    </CurrencyContext.Provider>
  )
}

export function useCurrency() {
  return useContext(CurrencyContext)
}
