import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { formatCurrency, formatNumber, computeProgress } from '@/lib/utils'
import { createClient } from '@/lib/supabase/server'
import type { Campaign } from '@/types'

export const metadata: Metadata = {
  title: 'Our Causes',
  description: 'Browse verified charity campaigns and choose the cause that speaks to your heart.',
}

// Campaigns are fetched from Supabase (a cookie-aware client), so this route
// accesses uncached data. Allow a blocking render instead of failing prerender.
export const instant = false

async function getCampaigns(): Promise<Campaign[]> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('campaigns')
      .select('*')
      .eq('status', 'active')
      .order('created_at', { ascending: false })

    if (error) throw error
    return data ?? []
  } catch {
    return []
  }
}

// Fallback sample data for development (before Supabase is connected)
const SAMPLE_CAMPAIGNS: Campaign[] = [
  {
    id: '1', slug: 'clean-water-appalachia', title: 'Clean Water for Rural Appalachia',
    description: 'Providing safe, clean water access to 5 rural communities across Appalachia.',
    short_description: 'Providing safe, clean water access to 5 rural communities.',
    featured_image: 'https://images.unsplash.com/photo-1519692933481-e162a57d6721?w=600&q=80',
    fundraising_goal: 50_000, amount_raised: 32_800, supporter_count: 214,
    status: 'active', start_date: null, end_date: null, created_at: '', updated_at: '',
  },
  {
    id: '2', slug: 'girls-education-fund', title: "Girls' Education Fund",
    description: "Keeping 500 girls in school with scholarships and learning materials.",
    short_description: "Scholarships, supplies and books for 500 girls.",
    featured_image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80',
    fundraising_goal: 80_000, amount_raised: 56_000, supporter_count: 389,
    status: 'active', start_date: null, end_date: null, created_at: '', updated_at: '',
  },
  {
    id: '3', slug: 'maternal-health-clinic-bavaria', title: 'Maternal Health Clinic',
    description: 'Equipping a rural health clinic to safely deliver 1,200 babies a year.',
    short_description: 'Safe deliveries and prenatal care for rural mothers.',
    featured_image: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=600&q=80',
    fundraising_goal: 120_000, amount_raised: 49_000, supporter_count: 156,
    status: 'active', start_date: null, end_date: null, created_at: '', updated_at: '',
  },
  {
    id: '4', slug: 'food-security-midwest', title: 'Food Security – Midwest Farmers',
    description: 'Equipping 200 smallholder farmers with tools, seeds and irrigation.',
    short_description: 'Tools and training for 200 smallholder farmers.',
    featured_image: 'https://images.unsplash.com/photo-1569880153113-76175596b08f?w=600&q=80',
    fundraising_goal: 65_000, amount_raised: 21_000, supporter_count: 93,
    status: 'active', start_date: null, end_date: null, created_at: '', updated_at: '',
  },
  {
    id: '5', slug: 'vocational-training-detroit', title: 'Vocational Training for Youth',
    description: 'Trade skills training for 300 unemployed youth in Detroit suburbs.',
    short_description: 'Trade skills and certifications for 300 young people.',
    featured_image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&q=80',
    fundraising_goal: 90_000, amount_raised: 67_500, supporter_count: 441,
    status: 'active', start_date: null, end_date: null, created_at: '', updated_at: '',
  },
  {
    id: '6', slug: 'shelter-displaced-families', title: 'Shelter for Displaced Families',
    description: 'Emergency shelters for 150 families displaced by flooding.',
    short_description: 'Emergency shelter for 150 flood-displaced families.',
    featured_image: 'https://images.unsplash.com/photo-1593113616828-6f22bca04804?w=600&q=80',
    fundraising_goal: 150_000, amount_raised: 82_000, supporter_count: 275,
    status: 'active', start_date: null, end_date: null, created_at: '', updated_at: '',
  },
]

export default async function CampaignsPage() {
  const dbCampaigns = await getCampaigns()
  const campaigns = dbCampaigns.length > 0 ? dbCampaigns : SAMPLE_CAMPAIGNS

  return (
    <div className="min-h-screen bg-[#F8F8F4] pt-20">
      {/* Hero */}
      <section className="bg-[#153D35] py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <Badge variant="sage" className="mb-4">Verified causes</Badge>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Causes</h1>
          <p className="text-white/70 text-lg">
            Every campaign is independently verified. Browse, choose your cause, and start your journey.
          </p>
        </div>
      </section>

      {/* Campaign grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {campaigns.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-[#6b7675] text-lg">No active campaigns at this time. Check back soon!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {campaigns.map((campaign) => {
                const progress = computeProgress(campaign.amount_raised, campaign.fundraising_goal)
                return (
                  <article key={campaign.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#e2e8e4] group hover:shadow-md transition-shadow flex flex-col">
                    <div className="relative h-52 overflow-hidden">
                      {campaign.featured_image ? (
                        <img
                          src={campaign.featured_image}
                          alt={campaign.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full bg-[#E8EFE9] flex items-center justify-center">
                          <span className="text-[#B8DCC9] text-4xl">🌿</span>
                        </div>
                      )}
                    </div>

                    <div className="p-6 flex flex-col flex-1">
                      <h2 className="font-bold text-[#252B29] text-lg mb-2 leading-tight">
                        {campaign.title}
                      </h2>
                      <p className="text-[#6b7675] text-sm mb-4 line-clamp-2 flex-1">
                        {campaign.short_description ?? campaign.description}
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
                          <span className="font-medium text-[#153D35]">{progress}% funded</span>
                          <span className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            {formatNumber(campaign.supporter_count)} supporters
                          </span>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <Link href={`/campaigns/${campaign.slug}`} className="flex-1">
                          <Button variant="outline" size="default" className="w-full">
                            Learn more
                          </Button>
                        </Link>
                        <Link href={`/donate?campaign=${campaign.id}`} className="flex-1">
                          <Button size="default" className="w-full">
                            Donate
                            <ArrowRight className="w-4 h-4" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
