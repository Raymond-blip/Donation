import type { Metadata } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import { Toaster } from 'sonner'
import { CurrencyProvider } from '@/components/currency/CurrencyProvider'
import './globals.css'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

const plusJakarta = Plus_Jakarta_Sans({
  variable: '--font-plus-jakarta',
  subsets: ['latin'],
  display: 'swap',
})

// The shared navbar reads the current path (client hook) and some pages read
// request-time data (Supabase cookies), so allow these routes to block instead
// of trying to prerender a static shell.
export const instant = false

export const metadata: Metadata = {
  title: {
    default: 'Kindora – Make Generosity Easy',
    template: '%s | Kindora',
  },
  description:
    'Kindora is a modern charity donation platform connecting passionate donors with verified causes that create lasting change across the United States and Germany.',
  keywords: ['charity', 'donate', 'United States', 'Germany', 'nonprofit', 'fundraising', 'kindora'],
  openGraph: {
    title: 'Kindora – Make Generosity Easy',
    description: 'Support verified causes and create lasting change across the US and Germany.',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased">
        <CurrencyProvider>{children}</CurrencyProvider>
        <Toaster
          position="top-right"
          richColors
          closeButton
          toastOptions={{
            style: { fontFamily: 'var(--font-inter)' },
          }}
        />
      </body>
    </html>
  )
}
