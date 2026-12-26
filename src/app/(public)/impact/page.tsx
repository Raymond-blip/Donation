import type { Metadata } from 'next'
import { Badge } from '@/components/ui/badge'
import { TrendingUp, Users, Droplets, BookOpen, Heart } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { formatCurrency } from '@/lib/utils'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Our Impact',
  description: 'See the measurable difference your donations have made across the United States, Germany and beyond.',
}

const METRICS = [
  { icon: TrendingUp, value: '$1.4M', label: 'Total raised', sub: 'Across all campaigns' },
  { icon: Users, value: '12,500+', label: 'Lives impacted', sub: 'Direct beneficiaries' },
  { icon: Droplets, value: '8,750', label: 'People with clean water', sub: 'From 7 water projects built' },
  { icon: BookOpen, value: '1,200', label: 'Children in school', sub: 'Supported with scholarships' },
  { icon: Heart, value: '3,847', label: 'Generous donors', sub: 'From across the US & Germany' },
]

const STORIES = [
  {
    name: 'Hannah, 12',
    location: 'Rural Kentucky',
    story: "Before the new well was built in my town, I walked 6km every morning to fetch water. Now I go to school instead. I want to be a doctor.",
    campaign: 'Clean Water for Rural Appalachia',
    image: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?w=400&q=80',
  },
  {
    name: 'Mia, 15',
    location: 'Detroit, Michigan',
    story: "My parents couldn't afford my school fees. The scholarship from Kindora donors changed everything. I passed top of my class.",
    campaign: "Girls' Education Fund",
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&q=80',
  },
]

export default function ImpactPage() {
  return (
    <div className="min-h-screen bg-[#F8F8F4] pt-20">
      {/* Hero */}
      <section className="bg-[#153D35] py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <Badge variant="sage" className="mb-4">Real results</Badge>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Your Impact in Numbers</h1>
          <p className="text-white/70 text-lg">
            Every dollar donated through Kindora is tracked, verified and accounted for. Here's what your collective generosity has achieved.
          </p>
        </div>
      </section>

      {/* Metrics */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {METRICS.map(({ icon: Icon, value, label, sub }) => (
              <div key={label} className="text-center">
                <div className="w-12 h-12 rounded-2xl bg-[#E8EFE9] flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-6 h-6 text-[#153D35]" />
                </div>
                <div className="text-2xl font-bold text-[#153D35] mb-1">{value}</div>
                <div className="font-medium text-[#252B29] text-sm mb-0.5">{label}</div>
                <div className="text-[#6b7675] text-xs">{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stories */}
      <section className="py-16 bg-[#F8F8F4]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-3">Voices from the field</Badge>
            <h2 className="text-3xl font-bold text-[#252B29]">Stories of change</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {STORIES.map((story) => (
              <div key={story.name} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#e2e8e4]">
                <img src={story.image} alt={story.name} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <Badge variant="secondary" className="mb-3 text-xs">{story.campaign}</Badge>
                  <p className="text-[#252B29] leading-relaxed mb-4 italic">"{story.story}"</p>
                  <div className="text-sm font-semibold text-[#153D35]">{story.name}</div>
                  <div className="text-xs text-[#6b7675]">{story.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#153D35] text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-white mb-4">Be part of the next story</h2>
          <p className="text-white/70 mb-8">Your donation today will appear in next year's impact report.</p>
          <Link href="/donate">
            <Button size="xl" variant="white">
              <Heart className="w-5 h-5 fill-[#153D35]" />
              Donate now
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
