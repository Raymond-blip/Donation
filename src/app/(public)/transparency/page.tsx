import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Heart, Shield, FileText, BarChart3, CheckCircle, Download } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'

export const metadata: Metadata = {
  title: 'Transparency',
  description: 'See exactly where your donation goes. Kindora publishes its financials, allocation and audit results openly.',
}

const ALLOCATION = [
  { label: 'Programmes & direct impact', value: 87 },
  { label: 'Operations & administration', value: 9 },
  { label: 'Fundraising', value: 4 },
]

const STATS = [
  { value: '$1.4M', label: 'Total raised to date' },
  { value: '$1.22M', label: 'Disbursed to causes' },
  { value: '24', label: 'Campaigns funded' },
  { value: '4%', label: 'Fundraising cost' },
]

const COMMITMENTS = [
  {
    icon: Shield,
    title: 'Independently audited',
    description: 'Our accounts are reviewed every year by an external auditor, and the results are published here.',
  },
  {
    icon: BarChart3,
    title: 'Open financials',
    description: 'We publish our allocation breakdown and annual reports so you can follow every dollar.',
  },
  {
    icon: CheckCircle,
    title: 'Verified partners only',
    description: 'Every organisation we fund passes a four-step verification and an annual re-check.',
  },
  {
    icon: FileText,
    title: 'Real reporting',
    description: 'We report outcomes, not just activity — with field evidence behind every claim.',
  },
]

const REPORTS = [
  { year: '2025', title: 'Annual Report 2025', size: 'PDF · 2.4 MB' },
  { year: '2024', title: 'Annual Report 2024', size: 'PDF · 2.1 MB' },
  { year: '2024', title: 'Independent Audit 2024', size: 'PDF · 860 KB' },
  { year: '2023', title: 'Annual Report 2023', size: 'PDF · 1.9 MB' },
]

export default function TransparencyPage() {
  return (
    <div className="min-h-screen bg-[#F8F8F4] pt-20">
      {/* Hero */}
      <section className="bg-[#153D35] py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <Badge variant="sage" className="mb-4">Accountability</Badge>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Transparency</h1>
          <p className="text-white/70 text-lg">
            Trust is earned. That is why we publish exactly where your money goes and how every campaign performs.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-[#153D35] mb-1">{s.value}</div>
                <div className="text-sm text-[#6b7675]">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Allocation */}
      <section className="py-16 bg-[#F8F8F4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-3">Every dollar accounted for</Badge>
            <h2 className="text-3xl font-bold text-[#252B29]">Where your money goes</h2>
          </div>
          <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-[#e2e8e4] space-y-8">
            {ALLOCATION.map((row) => (
              <div key={row.label}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-[#252B29]">{row.label}</span>
                  <span className="font-bold text-[#153D35]">{row.value}%</span>
                </div>
                <Progress value={row.value} />
              </div>
            ))}
            <p className="text-sm text-[#6b7675] pt-2">
              Figures are illustrative of our target allocation. Current audited results are available in the reports below.
            </p>
          </div>
        </div>
      </section>

      {/* Commitments */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-3">How we hold ourselves accountable</Badge>
            <h2 className="text-3xl font-bold text-[#252B29]">Our commitments to you</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {COMMITMENTS.map(({ icon: Icon, title, description }) => (
              <div key={title} className="bg-[#F8F8F4] rounded-2xl p-6 border border-[#e2e8e4]">
                <div className="w-10 h-10 rounded-xl bg-[#153D35] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold text-[#252B29] mb-2">{title}</h3>
                <p className="text-[#6b7675] text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reports */}
      <section className="py-16 bg-[#F8F8F4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-3">Documents</Badge>
            <h2 className="text-3xl font-bold text-[#252B29]">Annual reports &amp; audits</h2>
          </div>
          <div className="bg-white rounded-3xl divide-y divide-[#e2e8e4] border border-[#e2e8e4] overflow-hidden">
            {REPORTS.map((report) => (
              <a
                key={report.title}
                href="#"
                className="flex items-center justify-between gap-4 p-6 hover:bg-[#F8F8F4] transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#E8EFE9] flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5 text-[#153D35]" />
                  </div>
                  <div>
                    <div className="font-semibold text-[#252B29]">{report.title}</div>
                    <div className="text-sm text-[#6b7675]">{report.size}</div>
                  </div>
                </div>
                <Download className="w-5 h-5 text-[#153D35] shrink-0" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#153D35]">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Questions about our finances?</h2>
          <p className="text-white/70 mb-8">
            We are happy to share any detail. Reach out and a member of our team will respond.
          </p>
          <Link href="/contact">
            <Button size="xl" variant="white">
              <Heart className="w-5 h-5 fill-[#153D35]" />
              Contact us
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
