import type { Metadata } from 'next'
import { Badge } from '@/components/ui/badge'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'The terms that govern your use of the Kindora donation platform.',
}

const UPDATED = 'December 1, 2026'

const SECTIONS = [
  {
    heading: '1. Acceptance of terms',
    body: [
      'These Terms of Service ("Terms") govern your access to and use of the Kindora website and donation services. By using our services, you confirm that you have read, understood and agree to be bound by these Terms.',
    ],
  },
  {
    heading: '2. Eligibility',
    body: [
      'You must be at least 18 years old, or have the consent of a parent or guardian, to make a donation through Kindora. By donating, you confirm that you meet this requirement and that you are authorised to use the payment method provided.',
    ],
  },
  {
    heading: '3. Donations and payments',
    body: [
      'All donations are voluntary. Payments are processed securely by our third-party payment provider, Stripe. By submitting a donation you authorise us and our provider to charge the amount you specify.',
      'Donations are made to support the campaigns and partner organisations described on the site. Where a campaign is fully funded or otherwise closes, funds may be directed to a similar verified cause.',
    ],
  },
  {
    heading: '4. Refunds',
    body: [
      'Because donations are transferred to charitable causes, they are generally non-refundable once processed. If you believe a donation was made in error, contact us promptly and we will review your request in good faith.',
    ],
  },
  {
    heading: '5. Campaigns and partner organisations',
    body: [
      'Kindora works with verified partner organisations. While we take reasonable steps to confirm that partners are legitimate, we are not responsible for the independent actions of those organisations. Descriptions, images and impact figures are provided in good faith.',
    ],
  },
  {
    heading: '6. Prohibited conduct',
    body: [
      'You agree not to use our services for any unlawful purpose, to make fraudulent donations, to use a payment method you are not authorised to use, or to interfere with the security or normal operation of the site.',
    ],
  },
  {
    heading: '7. Intellectual property',
    body: [
      'All content on the site, including text, graphics, logos and software, is owned by or licensed to Kindora and is protected by applicable intellectual property laws. You may not reproduce or redistribute it without our permission.',
    ],
  },
  {
    heading: '8. Third-party services',
    body: [
      'Our services rely on third-party providers, including payment processing. Your use of those services may be subject to their own terms and policies, which we encourage you to review.',
    ],
  },
  {
    heading: '9. Disclaimers',
    body: [
      'Our services are provided on an "as is" and "as available" basis. We do not warrant that the site will be uninterrupted, error-free or free of harmful components. Nothing on the site constitutes professional, legal or financial advice.',
    ],
  },
  {
    heading: '10. Limitation of liability',
    body: [
      'To the fullest extent permitted by law, Kindora shall not be liable for any indirect, incidental or consequential damages arising from your use of the services. Nothing in these Terms limits any liability that cannot be limited by law.',
    ],
  },
  {
    heading: '11. Governing law',
    body: [
      'These Terms are governed by the laws of the State of California, United States, without regard to conflict-of-law principles. Where mandatory consumer protection laws in your country of residence apply, those protections remain unaffected.',
    ],
  },
  {
    heading: '12. Changes to these terms',
    body: [
      'We may update these Terms from time to time. When we do, we will revise the "last updated" date above. Your continued use of the services after changes take effect means you accept the revised Terms.',
    ],
  },
  {
    heading: '13. Contact us',
    body: [
      'If you have any questions about these Terms, email us at hello@kindora.org or write to us at 2261 Market Street, Suite 4432, San Francisco, CA 94114, USA.',
    ],
  },
]

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#F8F8F4] pt-20">
      {/* Hero */}
      <section className="bg-[#153D35] py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <Badge variant="sage" className="mb-4">Legal</Badge>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Terms of Service</h1>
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
