import type { Metadata } from 'next'
import DonationForm from '@/components/donations/DonationForm'
import { Heart, Shield, Lock, Repeat } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Donate',
  description: 'Support a cause today with a one-time or monthly donation through Kindora.',
}

// The donation form reads `searchParams`, so allow this route to block instead
// of being validated as an instant navigation.
export const instant = false

export default function DonatePage({
  searchParams,
}: {
  searchParams: Promise<{ frequency?: string; campaign?: string; amount?: string }>
}) {
  return (
    <div className="min-h-screen bg-[#F8F8F4] pt-20">
      {/* Header */}
      <section className="bg-[#153D35] py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center mx-auto mb-4">
            <Heart className="w-8 h-8 text-white fill-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">Make a Donation</h1>
          <p className="text-white/70 text-lg max-w-lg mx-auto">
            Your generosity creates real, measurable change. Every amount matters.
          </p>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-6 mt-8">
            {[
              { icon: Shield, text: 'Secure payment' },
              { icon: Lock, text: 'SSL encrypted' },
              { icon: Repeat, text: 'Cancel anytime' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-white/70 text-sm">
                <Icon className="w-4 h-4 text-[#B8DCC9]" />
                {text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <DonationForm searchParams={searchParams} />
        </div>
      </section>
    </div>
  )
}
