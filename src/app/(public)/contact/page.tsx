import type { Metadata } from 'next'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import ContactForm from '@/components/homepage/ContactForm'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with the Kindora team.',
}

const CONTACT_INFO = [
  { icon: Mail, label: 'Email', value: 'hello@kindora.org', href: 'mailto:hello@kindora.org' },
  { icon: Phone, label: 'Phone', value: '+1 (415) 555-0142', href: 'tel:+14155550142' },
  { icon: MapPin, label: 'Address', value: '2261 Market Street, Suite 4432, San Francisco, CA', href: null },
  { icon: Clock, label: 'Office Hours', value: 'Mon–Fri, 9 AM – 5 PM PT', href: null },
]

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#F8F8F4] pt-20">
      <section className="bg-[#153D35] py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <Badge variant="sage" className="mb-4">Get in touch</Badge>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Contact Us</h1>
          <p className="text-white/70 text-lg">
            Have a question, partnership enquiry or just want to say hello? We'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact info */}
            <div>
              <h2 className="text-2xl font-bold text-[#252B29] mb-8">Reach out directly</h2>
              <div className="space-y-6">
                {CONTACT_INFO.map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#E8EFE9] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#153D35]" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-[#6b7675] uppercase tracking-wide mb-1">{label}</div>
                      {href ? (
                        <a href={href} className="text-[#252B29] hover:text-[#153D35] transition-colors font-medium">
                          {value}
                        </a>
                      ) : (
                        <span className="text-[#252B29] font-medium">{value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 bg-[#E8EFE9] rounded-2xl p-6">
                <h3 className="font-bold text-[#252B29] mb-2">For media enquiries</h3>
                <p className="text-[#6b7675] text-sm">
                  Press, podcast or TV appearances? Email us at{' '}
                  <a href="mailto:media@kindora.org" className="text-[#153D35] underline">media@kindora.org</a>
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-[#e2e8e4]">
              <h2 className="text-2xl font-bold text-[#252B29] mb-6">Send a message</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
