import type { Metadata } from 'next'
import { Target, Eye, Heart, Users, Shield, TrendingUp, ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Kindora\'s mission to make generosity easy and impactful across the United States, Germany and beyond.',
}

const VALUES = [
  { icon: Shield, title: 'Transparency', description: 'We publish our financials openly. You always know where every dollar goes.' },
  { icon: Heart, title: 'Compassion', description: 'Every decision we make starts with asking what is best for the people we serve.' },
  { icon: TrendingUp, title: 'Impact', description: 'We measure outcomes, not just outputs. If a programme stops working, we change it.' },
  { icon: Users, title: 'Community', description: 'We build alongside the communities we serve, not for them from a distance.' },
]

const TEAM = [
  { name: 'Sarah Mitchell', role: 'Executive Director', initials: 'SM', bio: 'Development economist with 15 years of experience in social impact across the US and Europe.' },
  { name: 'Daniel Fischer', role: 'Head of Programmes', initials: 'DF', bio: 'Former UN programme officer. Expert in education and health interventions.' },
  { name: 'Rachel Nguyen', role: 'Head of Technology', initials: 'RN', bio: 'Full-stack engineer passionate about using technology to democratize generosity.' },
  { name: 'Michael Brandt', role: 'Head of Finance', initials: 'MB', bio: 'Certified public accountant. Keeps us honest, transparent and financially disciplined.' },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F8F8F4] pt-20">
      {/* Hero */}
      <section className="bg-[#153D35] py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <Badge variant="sage" className="mb-4">Our story</Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Making generosity<br />as easy as possible
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
            Kindora was founded on a simple belief: people everywhere are deeply generous, and technology should remove every barrier between that generosity and the people who need it most.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-[#E8EFE9] rounded-3xl p-10">
              <div className="w-12 h-12 rounded-2xl bg-[#153D35] flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-[#252B29] mb-3">Our Mission</h2>
              <p className="text-[#3a4240] leading-relaxed">
                To build the most trusted and accessible charity donation platform across the United States and Germany — connecting passionate donors with verified causes and creating a culture of sustainable, transparent giving.
              </p>
            </div>
            <div className="bg-[#153D35] rounded-3xl p-10">
              <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center mb-4">
                <Eye className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-3">Our Vision</h2>
              <p className="text-white/80 leading-relaxed">
                A world where no child goes without education, no mother faces childbirth without care, and no community lacks clean water — funded by the collective generosity of people who care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-[#F8F8F4]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-3">What we stand for</Badge>
            <h2 className="text-3xl font-bold text-[#252B29]">Our core values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map(({ icon: Icon, title, description }) => (
              <div key={title} className="bg-white rounded-2xl p-6 shadow-sm border border-[#e2e8e4]">
                <div className="w-10 h-10 rounded-xl bg-[#E8EFE9] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-[#153D35]" />
                </div>
                <h3 className="font-bold text-[#252B29] mb-2">{title}</h3>
                <p className="text-[#6b7675] text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-3">The people behind Kindora</Badge>
            <h2 className="text-3xl font-bold text-[#252B29]">Our team</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM.map((member) => (
              <div key={member.name} className="text-center">
                <div className="w-20 h-20 rounded-full bg-[#153D35] flex items-center justify-center mx-auto mb-4 text-white text-xl font-bold">
                  {member.initials}
                </div>
                <h3 className="font-bold text-[#252B29] mb-1">{member.name}</h3>
                <div className="text-[#153D35] text-sm font-medium mb-3">{member.role}</div>
                <p className="text-[#6b7675] text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#153D35]">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to make a difference?</h2>
          <p className="text-white/70 mb-8">Join thousands of donors supporting causes that matter.</p>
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
