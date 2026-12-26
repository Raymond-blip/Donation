import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Users, Heart, Share2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { formatCurrency, formatNumber, computeProgress, formatDate } from '@/lib/utils'
import { createClient } from '@/lib/supabase/server'
import type { Campaign } from '@/types'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  return {
    title: slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
  }
}

// The campaign is fetched from Supabase (a cookie-aware client), so this route
// accesses uncached data. Allow a blocking render instead of failing prerender.
export const instant = false

async function getCampaign(slug: string): Promise<Campaign | null> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('campaigns')
      .select('*')
      .eq('slug', slug)
      .eq('status', 'active')
      .single()
    if (error) return null
    return data
  } catch {
    return null
  }
}

// Sample fallback
const SAMPLE: Record<string, Partial<Campaign>> = {
  'clean-water-appalachia': {
    title: 'Clean Water for Rural Appalachia',
    description: `Access to clean water is a fundamental right, yet thousands of families still lack it.

In five rural communities across Appalachia, families walk up to 8km daily to collect water from contaminated sources. This leads to preventable waterborne illnesses, keeps children out of school, and traps families in cycles of illness and poverty.

Your donation will fund the drilling of 5 wells with solar-powered pumps, reaching over 2,500 direct beneficiaries. Every dollar raised goes directly to materials, skilled engineers, and local labour — keeping your contribution in the community.

**What we'll deliver:**
- 5 solar-powered water wells
- Water quality testing and monitoring
- Community maintenance training
- 12-month follow-up support`,
    fundraising_goal: 50_000, amount_raised: 32_800, supporter_count: 214,
    featured_image: 'https://images.unsplash.com/photo-1519692933481-e162a57d6721?w=1200&q=85',
  },
}

export default async function CampaignDetailPage({ params }: Props) {
  const { slug } = await params
  const dbCampaign = await getCampaign(slug)
  const sample = SAMPLE[slug]

  if (!dbCampaign && !sample) notFound()

  const campaign = dbCampaign ?? ({
    id: slug, slug, status: 'active',
    start_date: null, end_date: null, created_at: new Date().toISOString(), updated_at: '',
    short_description: null,
    ...sample,
  } as Campaign)

  const progress = computeProgress(campaign.amount_raised, campaign.fundraising_goal)
  const remaining = campaign.fundraising_goal - campaign.amount_raised

  return (
    <div className="min-h-screen bg-[#F8F8F4] pt-20">
      {/* Hero image */}
      <div className="relative h-72 md:h-96 overflow-hidden">
        {campaign.featured_image ? (
          <img src={campaign.featured_image} alt={campaign.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-[#153D35]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-6 left-6">
          <Link href="/campaigns" className="inline-flex items-center gap-2 text-white/80 text-sm hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to causes
          </Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main content */}
          <div className="lg:col-span-2">
            <Badge variant="secondary" className="mb-4">Active Campaign</Badge>
            <h1 className="text-2xl md:text-3xl font-bold text-[#252B29] mb-6">{campaign.title}</h1>

            <div className="prose prose-sm max-w-none text-[#252B29]">
              {campaign.description.split('\n\n').map((para, i) => (
                <p key={i} className="mb-4 leading-relaxed text-[#3a4240]">{para}</p>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Progress card */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#e2e8e4] sticky top-24">
              <div className="mb-4">
                <div className="text-3xl font-bold text-[#153D35] mb-1">
                  {formatCurrency(campaign.amount_raised)}
                </div>
                <div className="text-[#6b7675] text-sm">
                  raised of {formatCurrency(campaign.fundraising_goal)} goal
                </div>
              </div>

              <Progress value={progress} className="mb-3" />

              <div className="flex justify-between text-sm mb-6">
                <span className="font-semibold text-[#153D35]">{progress}% funded</span>
                <span className="flex items-center gap-1 text-[#6b7675]">
                  <Users className="w-3.5 h-3.5" />
                  {formatNumber(campaign.supporter_count)} supporters
                </span>
              </div>

              {remaining > 0 && (
                <div className="bg-[#E8EFE9] rounded-xl p-3 mb-5 text-sm text-center text-[#153D35]">
                  <strong>{formatCurrency(remaining)}</strong> still needed
                </div>
              )}

              <div className="flex flex-col gap-3">
                <Link href={`/donate?campaign=${campaign.id}`}>
                  <Button size="lg" className="w-full">
                    <Heart className="w-4 h-4 fill-white" />
                    Donate now
                  </Button>
                </Link>
                <Link href={`/donate?campaign=${campaign.id}&frequency=monthly`}>
                  <Button size="lg" variant="outline" className="w-full">
                    Give monthly
                  </Button>
                </Link>
              </div>

              {campaign.end_date && (
                <p className="text-xs text-[#6b7675] text-center mt-4">
                  Campaign ends {formatDate(campaign.end_date)}
                </p>
              )}
            </div>

            {/* Share */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#e2e8e4]">
              <div className="flex items-center gap-2 text-[#252B29] font-medium mb-3">
                <Share2 className="w-4 h-4 text-[#153D35]" />
                Share this cause
              </div>
              <p className="text-[#6b7675] text-xs">
                Every share can bring in a new donor. Help us spread the word.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
