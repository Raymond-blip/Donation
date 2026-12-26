import {
  CheckCircle,
  Globe,
  Heart,
  Repeat,
  Shield,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react'

const ITEMS = [
  { icon: TrendingUp, label: '$1.4M raised to date' },
  { icon: Users, label: '3,847 generous donors' },
  { icon: Heart, label: '12,500+ lives impacted' },
  { icon: Globe, label: '24 active campaigns' },
  { icon: Shield, label: 'Independently audited every year' },
  { icon: CheckCircle, label: '78% of every dollar goes to programmes' },
  { icon: Zap, label: 'Set up in under 2 minutes' },
  { icon: Repeat, label: 'Cancel monthly gifts anytime' },
]

/**
 * Continuously scrolling ticker. The list is rendered twice so the
 * translateX(-50%) loop is seamless. Pure CSS animation (see globals.css).
 */
export default function ImpactMarquee() {
  const row = [...ITEMS, ...ITEMS]

  return (
    <div className="relative mt-14 overflow-hidden border-t border-white/10 pt-8 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
        {row.map((item, i) => {
          const Icon = item.icon
          return (
            <span
              key={i}
              className="flex items-center gap-2 whitespace-nowrap text-sm text-white/70"
            >
              <Icon className="h-4 w-4 shrink-0 text-[#B8DCC9]" />
              {item.label}
            </span>
          )
        })}
      </div>
    </div>
  )
}
