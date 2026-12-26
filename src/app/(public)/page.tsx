import React from 'react'
import Link from 'next/link'
import {
  Heart,
  TrendingUp,
  Users,
  Globe,
  CheckCircle,
  ArrowRight,
  Star,
  Shield,
  Repeat,
  Zap,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import Carousel from '@/components/ui/carousel'
import HeroSlideshow from '@/components/homepage/HeroSlideshow'
import ImpactMarquee from '@/components/homepage/ImpactMarquee'
import { formatCurrency, formatNumber, computeProgress } from '@/lib/utils'

// ─── Static sample data (replace with Supabase queries in production) ────────

const STATS = [
  { icon: TrendingUp, value: '$1.4M', label: 'Total Raised', color: 'text-[#153D35]' },
  { icon: Users, value: '3,847', label: 'Generous Donors', color: 'text-[#153D35]' },
  { icon: Heart, value: '12,500+', label: 'Lives Impacted', color: 'text-[#153D35]' },
  { icon: Globe, value: '24', label: 'Active Campaigns', color: 'text-[#153D35]' },
]

const FEATURED_CAMPAIGNS = [
  {
    id: '1',
    slug: 'clean-water-appalachia',
    title: 'Clean Water for Rural Appalachia',
    short_description: 'Providing safe, clean water access to 5 rural communities across Appalachia.',
    fundraising_goal: 50_000,
    amount_raised: 32_800,
    supporter_count: 214,
    featured_image: 'https://images.unsplash.com/photo-1519692933481-e162a57d6721?w=600&q=80',
    category: 'Water & Sanitation',
  },
  {
    id: '2',
    slug: 'girls-education-fund',
    title: "Girls' Education Fund – US & Germany",
    short_description: "Keeping 500 girls in school with scholarships, supplies and learning materials.",
    fundraising_goal: 80_000,
    amount_raised: 56_000,
    supporter_count: 389,
    featured_image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80',
    category: 'Education',
  },
  {
    id: '3',
    slug: 'maternal-health-clinic-bavaria',
    title: 'Maternal Health Clinic – Bavaria, Germany',
    short_description: 'Equipping a rural health clinic to safely deliver 1,200 babies every year.',
    fundraising_goal: 120_000,
    amount_raised: 49_000,
    supporter_count: 156,
    featured_image: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=600&q=80',
    category: 'Healthcare',
  },
  {
    id: '4',
    slug: 'food-security-midwest',
    title: 'Food Security – Midwest Farmers',
    short_description: 'Equipping 200 smallholder farmers with tools, seeds and irrigation.',
    fundraising_goal: 65_000,
    amount_raised: 21_000,
    supporter_count: 93,
    featured_image: 'https://images.unsplash.com/photo-1569880153113-76175596b08f?w=600&q=80',
    category: 'Food Security',
  },
  {
    id: '5',
    slug: 'vocational-training-detroit',
    title: 'Vocational Training for Youth',
    short_description: 'Trade skills training for 300 unemployed youth in Detroit suburbs.',
    fundraising_goal: 90_000,
    amount_raised: 67_500,
    supporter_count: 441,
    featured_image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&q=80',
    category: 'Employment',
  },
  {
    id: '6',
    slug: 'shelter-displaced-families',
    title: 'Shelter for Displaced Families',
    short_description: 'Emergency shelters for 150 families displaced by flooding.',
    fundraising_goal: 150_000,
    amount_raised: 82_000,
    supporter_count: 275,
    featured_image: 'https://images.unsplash.com/photo-1593113616828-6f22bca04804?w=600&q=80',
    category: 'Housing',
  },
]

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Choose a Cause',
    description: 'Browse verified campaigns and find the cause that speaks to your heart.',
    icon: Heart,
  },
  {
    step: '02',
    title: 'Pick Your Amount',
    description: 'Select from preset amounts or enter a custom figure. Give once or monthly.',
    icon: Zap,
  },
  {
    step: '03',
    title: 'Secure Checkout',
    description: 'Complete your gift through our Paystack-powered secure payment in seconds.',
    icon: Shield,
  },
  {
    step: '04',
    title: 'See Your Impact',
    description: 'Receive updates showing exactly how your donation is changing lives.',
    icon: TrendingUp,
  },
]

const TESTIMONIALS = [
  {
    name: 'Emily Carter',
    location: 'Austin, Texas',
    text: "I've been donating monthly to the girls' education campaign for 8 months now. The updates I receive make me feel genuinely connected to the impact. Kindora made it effortless.",
    rating: 5,
    avatar: 'EC',
  },
  {
    name: 'Lukas Weber',
    location: 'Munich, Germany',
    text: "The transparency is what won me over. I can see exactly where every dollar goes. I set up a $25 monthly donation and haven't looked back.",
    rating: 5,
    avatar: 'LW',
  },
  {
    name: 'Marcus Reed',
    location: 'Seattle, Washington',
    text: "Setting up a monthly subscription was as simple as subscribing to a streaming service. It took less than 2 minutes. I'm proud of what we're building together.",
    rating: 5,
    avatar: 'MR',
  },
  {
    name: 'Sarah Nguyen',
    location: 'Portland, Oregon',
    text: "I started with a single $50 gift and now give monthly. Seeing the quarterly impact reports — with photos and real numbers — makes me trust that my money is doing exactly what I hoped.",
    rating: 5,
    avatar: 'SN',
  },
  {
    name: 'Anna Schmidt',
    location: 'Hamburg, Germany',
    text: "I love that I could donate in euros without any hassle, and that there's no account to create. Three clicks and it was done. This is how giving should feel.",
    rating: 5,
    avatar: 'AS',
  },
  {
    name: 'David Okafor',
    location: 'Atlanta, Georgia',
    text: "The transparency reports convinced me. I can see the breakdown of where every dollar goes, and the monthly giving was set up in about a minute. Highly recommend.",
    rating: 5,
    avatar: 'DO',
  },
]

const TRANSPARENCY_ITEMS = [
  { percentage: '78%', label: 'Goes directly to programmes', color: 'bg-[#153D35]' },
  { percentage: '14%', label: 'Operations & logistics', color: 'bg-[#B8DCC9]' },
  { percentage: '8%', label: 'Platform & technology', color: 'bg-[#E8EFE9] text-[#153D35]' },
]

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">
      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <HeroSlideshow />

      {/* ── Stats ─────────────────────────────────────────────────────────── */}
      <section className="bg-[#153D35] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map(({ icon: Icon, value, label }) => (
              <div key={label} className="text-center">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-6 h-6 text-[#B8DCC9]" />
                </div>
                <div className="text-3xl font-bold text-white mb-1">{value}</div>
                <div className="text-white/60 text-sm">{label}</div>
              </div>
            ))}
          </div>

          <ImpactMarquee />
        </div>
      </section>

      {/* ── Featured campaigns ────────────────────────────────────────────── */}
      <section className="py-20 bg-[#F8F8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-3">Featured Causes</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-[#252B29] mb-4">
              Causes that need you now
            </h2>
            <p className="text-[#6b7675] max-w-xl mx-auto">
              Every campaign is verified by our team. Your donation goes directly to the people who need it most.
            </p>
          </div>

          <Carousel
            ariaLabel="Featured causes"
            perView={{ base: 1, md: 2, lg: 3 }}
            className="-mx-3"
            itemClassName="px-3"
          >
            {FEATURED_CAMPAIGNS.map((campaign) => {
              const progress = computeProgress(campaign.amount_raised, campaign.fundraising_goal)
              return (
                <div key={campaign.id} className="flex h-full flex-col bg-white rounded-2xl overflow-hidden shadow-sm border border-[#e2e8e4] group hover:shadow-md transition-shadow">
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={campaign.featured_image}
                      alt={campaign.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <Badge variant="sage">{campaign.category}</Badge>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-bold text-[#252B29] text-lg mb-2 leading-tight">
                      {campaign.title}
                    </h3>
                    <p className="text-[#6b7675] text-sm mb-4 line-clamp-2 flex-1">
                      {campaign.short_description}
                    </p>

                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="font-semibold text-[#153D35]">
                          {formatCurrency(campaign.amount_raised)}
                        </span>
                        <span className="text-[#6b7675]">
                          of {formatCurrency(campaign.fundraising_goal)}
                        </span>
                      </div>
                      <Progress value={progress} />
                      <div className="flex justify-between text-xs text-[#6b7675] mt-1.5">
                        <span>{progress}% funded</span>
                        <span>{formatNumber(campaign.supporter_count)} supporters</span>
                      </div>
                    </div>

                    <Link href={`/campaigns/${campaign.slug}`}>
                      <Button variant="default" size="default" className="w-full">
                        Support this cause
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              )
            })}
          </Carousel>

          <div className="text-center mt-10">
            <Link href="/campaigns">
              <Button variant="outline" size="lg">
                View all causes
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── How it works ──────────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <Badge variant="secondary" className="mb-3">Simple process</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-[#252B29] mb-4">
              Give in 4 easy steps
            </h2>
            <p className="text-[#6b7675] max-w-xl mx-auto">
              We've removed every barrier between your generosity and the people who need it.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {HOW_IT_WORKS.map(({ step, title, description, icon: Icon }, i) => (
              <div key={step} className="relative">
                {i < HOW_IT_WORKS.length - 1 && (
                  <div className="hidden lg:block absolute top-6 left-full w-full h-px bg-[#e2e8e4] z-0" />
                )}
                <div className="relative z-10 text-center">
                  <div className="w-12 h-12 rounded-2xl bg-[#153D35] flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-xs font-bold text-[#B8DCC9] tracking-widest mb-2">STEP {step}</div>
                  <h3 className="font-bold text-[#252B29] mb-2">{title}</h3>
                  <p className="text-[#6b7675] text-sm leading-relaxed">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Monthly giving CTA ────────────────────────────────────────────── */}
      <section className="py-20 bg-[#153D35]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="sage" className="mb-4">Monthly giving</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
                Small monthly gifts<br />create{' '}
                <span className="text-[#B8DCC9]">lasting change</span>
              </h2>
              <p className="text-white/70 mb-6 leading-relaxed">
                A $25 monthly donation — the cost of a few takeout meals — funds a child's education for a full term. Set it up once and your generosity works every month automatically.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Cancel or pause anytime from your dashboard',
                  'Automatic charge, no manual transfers',
                  'Monthly impact reports by email',
                  'Tax receipt for every payment',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-white/80 text-sm">
                    <CheckCircle className="w-4 h-4 text-[#B8DCC9] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/donate?frequency=monthly">
                <Button size="lg" variant="white">
                  <Repeat className="w-4 h-4" />
                  Start monthly giving
                </Button>
              </Link>
            </div>

            <div className="bg-white/10 rounded-2xl p-8 backdrop-blur-sm border border-white/20">
              <h3 className="text-white font-semibold mb-6 text-center">Your monthly gift in action</h3>
              <div className="space-y-4">
                {[
                  { amount: 25, impact: "Buys textbooks for 1 child" },
                  { amount: 50, impact: "Funds a week of meals for 5 families" },
                  { amount: 100, impact: "Pays school fees for a term" },
                  { amount: 250, impact: "Covers prenatal care for 2 mothers" },
                  { amount: 500, impact: "Builds a community water well serving 50 families" },
                ].map(({ amount, impact }) => (
                  <div key={amount} className="flex items-center justify-between p-3 bg-white/10 rounded-xl">
                    <span className="text-white font-bold">{formatCurrency(amount)}/mo</span>
                    <span className="text-white/70 text-sm text-right">{impact}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ──────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#F8F8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-3">Donor stories</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-[#252B29] mb-4">
              What our donors say
            </h2>
          </div>

          <Carousel
            ariaLabel="Donor stories"
            perView={{ base: 1, md: 2, lg: 3 }}
            className="-mx-3"
            itemClassName="px-3"
          >
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="flex h-full flex-col bg-white rounded-2xl p-8 shadow-sm border border-[#e2e8e4]">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-[#252B29] text-sm leading-relaxed mb-6 flex-1">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#153D35] flex items-center justify-center text-white text-sm font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-[#252B29] text-sm">{t.name}</div>
                    <div className="text-[#6b7675] text-xs">{t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </Carousel>
        </div>
      </section>

      {/* ── Transparency ──────────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge variant="secondary" className="mb-3">Financial transparency</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-[#252B29] mb-4">
                Where every dollar goes
              </h2>
              <p className="text-[#6b7675] mb-8 leading-relaxed">
                We publish our financials openly because trust is the foundation of everything we do. 78 cents of every dollar you donate reaches the people we serve.
              </p>
              <div className="space-y-4">
                {TRANSPARENCY_ITEMS.map(({ percentage, label, color }) => (
                  <div key={label} className="flex items-center gap-4">
                    <div className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center`}>
                      <span className="text-sm font-bold text-white">{percentage}</span>
                    </div>
                    <span className="text-[#252B29] font-medium">{label}</span>
                  </div>
                ))}
              </div>
              <Link href="/transparency" className="inline-flex items-center gap-2 mt-8 text-[#153D35] font-semibold text-sm hover:underline">
                View our annual report
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-[#E8EFE9] rounded-3xl p-10 text-center">
              <div className="relative w-48 h-48 mx-auto mb-6">
                <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                  <circle cx="18" cy="18" r="15.9" fill="none" stroke="#e2e8e4" strokeWidth="3" />
                  <circle cx="18" cy="18" r="15.9" fill="none" stroke="#153D35" strokeWidth="3"
                    strokeDasharray="78 22" strokeLinecap="round" />
                  <circle cx="18" cy="18" r="15.9" fill="none" stroke="#B8DCC9" strokeWidth="3"
                    strokeDasharray="14 86" strokeDashoffset="-78" strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-bold text-[#153D35]">78%</span>
                  <span className="text-xs text-[#6b7675]">to programmes</span>
                </div>
              </div>
              <p className="text-[#252B29] font-semibold">Verified by independent auditors</p>
              <p className="text-[#6b7675] text-sm mt-1">Annual audit published every January</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
