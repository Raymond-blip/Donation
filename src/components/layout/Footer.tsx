import React from 'react'
import Link from 'next/link'
import { Heart, Mail, Phone, MapPin } from 'lucide-react'
import CurrentYear from '@/components/layout/CurrentYear'

const CAUSES = [
  { href: '/campaigns', label: 'All Causes' },
  { href: '/campaigns?category=education', label: 'Education' },
  { href: '/campaigns?category=health', label: 'Healthcare' },
  { href: '/campaigns?category=water', label: 'Clean Water' },
  { href: '/campaigns?category=food', label: 'Food Security' },
]

const COMPANY = [
  { href: '/about', label: 'About Us' },
  { href: '/impact', label: 'Our Impact' },
  { href: '/contact', label: 'Contact' },
  { href: '/blog', label: 'Blog' },
]

const LEGAL = [
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Service' },
  { href: '/transparency', label: 'Transparency' },
]

export default function Footer() {
  return (
    <footer className="bg-[#153D35] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 group mb-4">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <Heart className="w-4 h-4 text-white fill-white" />
              </div>
              <span className="text-xl font-bold">Kindora</span>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed">
              Making generosity easy. We connect passionate donors with verified causes that create lasting change across the United States, Germany and beyond.
            </p>
          </div>

          {/* Causes */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-widest text-white/50 mb-4">Our Causes</h3>
            <ul className="space-y-3">
              {CAUSES.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/70 text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-widest text-white/50 mb-4">Company</h3>
            <ul className="space-y-3">
              {COMPANY.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/70 text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-widest text-white/50 mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#B8DCC9] mt-0.5 shrink-0" />
                <a href="mailto:hello@kindora.org" className="text-white/70 text-sm hover:text-white transition-colors">
                  hello@kindora.org
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#B8DCC9] mt-0.5 shrink-0" />
                <a href="tel:+14155550142" className="text-white/70 text-sm hover:text-white transition-colors">
                  +1 (415) 555-0142
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#B8DCC9] mt-0.5 shrink-0" />
                <span className="text-white/70 text-sm">
                  2261 Market Street, Suite 4432,<br />San Francisco, CA 94114, USA
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/50 text-sm">
            &copy; <CurrentYear /> Kindora. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            {LEGAL.map((link) => (
              <Link key={link.href} href={link.href} className="text-white/50 text-sm hover:text-white/80 transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-1 text-white/50 text-sm">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-[#B8DCC9] fill-[#B8DCC9]" />
            <span>for the world</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
