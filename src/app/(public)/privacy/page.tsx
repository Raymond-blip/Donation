import type { Metadata } from 'next'
import { Badge } from '@/components/ui/badge'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Kindora collects, uses and protects your personal information.',
}

const UPDATED = 'December 1, 2026'

const SECTIONS = [
  {
    heading: '1. Introduction',
    body: [
      'Kindora ("we", "us" or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, share and safeguard personal information when you use our website and donation services.',
      'By using Kindora, you agree to the practices described in this policy. If you do not agree, please do not use our services.',
    ],
  },
  {
    heading: '2. Information we collect',
    body: [
      'Information you provide: when you make a donation or contact us, we may collect your name, email address, postal address and the amount and cause of your donation.',
      'Payment information: card payments are processed by our payment provider, Stripe. Your full card details are entered directly with Stripe and are never stored on our servers.',
      'Information collected automatically: we collect basic technical data such as your IP address, browser type and pages visited, to keep our site secure and improve it.',
    ],
  },
  {
    heading: '3. How we use your information',
    body: [
      'We use your information to process donations, issue receipts, respond to enquiries, send updates you have asked for, prevent fraud and meet our legal and accounting obligations.',
      'We will only send you communications you have asked for, and you can unsubscribe at any time.',
    ],
  },
  {
    heading: '4. Legal bases for processing',
    body: [
      'Where the GDPR applies, we process personal data on the following legal bases: performance of a contract (processing your donation), legitimate interests (security, fraud prevention and improving our services), consent (optional communications) and compliance with legal obligations (financial record-keeping).',
    ],
  },
  {
    heading: '5. Sharing your information',
    body: [
      'We share personal data only with service providers who help us operate, such as our payment processor and email provider, and only to the extent necessary. We may also share information where required by law.',
      'We never sell your personal information.',
    ],
  },
  {
    heading: '6. Cookies',
    body: [
      'We use a small number of cookies to keep the site working and to understand how it is used. You can control cookies through your browser settings; disabling some cookies may affect how the site functions.',
    ],
  },
  {
    heading: '7. Data retention',
    body: [
      'We retain donation records for as long as required by tax and accounting law. Other personal data is kept only for as long as necessary for the purpose for which it was collected, or until you ask us to delete it.',
    ],
  },
  {
    heading: '8. Security',
    body: [
      'We use industry-standard measures, including encryption in transit, to protect your information. No method of transmission or storage is completely secure, but we work continuously to safeguard your data.',
    ],
  },
  {
    heading: '9. Your rights',
    body: [
      'Depending on where you live, you may have the right to access, correct, delete or restrict the use of your personal data, to object to processing, and to data portability. You may also have the right to withdraw consent at any time.',
      'To exercise any of these rights, contact us using the details below.',
    ],
  },
  {
    heading: '10. International transfers',
    body: [
      'We may process data in countries other than your own. Where we transfer personal data internationally, we put appropriate safeguards in place in line with applicable law.',
    ],
  },
  {
    heading: '11. Children\'s privacy',
    body: [
      'Our services are not directed at children under 16, and we do not knowingly collect their personal information. If you believe a child has provided us with data, please contact us so we can remove it.',
    ],
  },
  {
    heading: '12. Changes to this policy',
    body: [
      'We may update this Privacy Policy from time to time. When we do, we will revise the "last updated" date above. Continued use of our services after changes means you accept the updated policy.',
    ],
  },
  {
    heading: '13. Contact us',
    body: [
      'If you have any questions about this Privacy Policy or how we handle your data, email us at hello@kindora.org or write to us at 2261 Market Street, Suite 4432, San Francisco, CA 94114, USA.',
    ],
  },
]

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#F8F8F4] pt-20">
      {/* Hero */}
      <section className="bg-[#153D35] py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <Badge variant="sage" className="mb-4">Legal</Badge>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Privacy Policy</h1>
          <p className="text-white/70">Last updated: {UPDATED}</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-[#e2e8e4] space-y-10">
            {SECTIONS.map((section) => (
              <div key={section.heading}>
                <h2 className="text-xl font-bold text-[#252B29] mb-3">{section.heading}</h2>
                <div className="space-y-3">
                  {section.body.map((paragraph, i) => (
                    <p key={i} className="text-[#3a4240] leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
