'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import CurrencySwitcher from '@/components/currency/CurrencySwitcher'

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/campaigns', label: 'Our Causes' },
  { href: '/impact', label: 'Impact' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  // Only the homepage has a dark hero behind the navbar. On every other page the
  // top of the page is light, so the navbar must stay solid there (dark text on
  // white) to keep the links readable.
  const isHome = pathname === '/'
  const solid = scrolled || !isHome

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
    // Re-sync on navigation so the navbar style matches the new page's scroll position.
    setScrolled(window.scrollY > 20)
  }, [pathname])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        solid
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#e2e8e4]'
          : 'bg-transparent',
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full bg-[#153D35] flex items-center justify-center group-hover:bg-[#1f5547] transition-colors">
              <Heart className="w-4 h-4 text-white fill-white" />
            </div>
            <span
              className={cn(
                'text-xl font-bold tracking-tight transition-colors',
                solid ? 'text-[#153D35]' : 'text-white drop-shadow-sm',
              )}
            >
              Kindora
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                  pathname === link.href
                    ? solid
                      ? 'text-[#153D35] bg-[#E8EFE9]'
                      : 'text-white bg-white/20'
                    : solid
                      ? 'text-[#252B29] hover:text-[#153D35] hover:bg-[#E8EFE9]'
                      : 'text-white/90 hover:text-white hover:bg-white/15',
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <CurrencySwitcher variant={solid ? 'auto' : 'light'} />
            <Link href="/donate">
              <Button size="default" className="shadow-md">
                <Heart className="w-4 h-4" />
                Donate Now
              </Button>
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={cn(
              'md:hidden p-2 rounded-lg transition-colors',
              solid ? 'text-[#252B29] hover:bg-[#E8EFE9]' : 'text-white hover:bg-white/15',
            )}
            aria-label="Toggle navigation"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          'md:hidden overflow-hidden transition-all duration-300 bg-white border-b border-[#e2e8e4]',
          isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0',
        )}
      >
        <nav className="px-4 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'block px-4 py-3 rounded-lg text-sm font-medium transition-colors',
                pathname === link.href
                  ? 'text-[#153D35] bg-[#E8EFE9]'
                  : 'text-[#252B29] hover:text-[#153D35] hover:bg-[#E8EFE9]',
              )}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 pb-1 border-t border-[#e2e8e4] flex flex-col gap-2">
            <div className="flex justify-center pb-1">
              <CurrencySwitcher />
            </div>
            <Link href="/donate" className="block">
              <Button size="default" className="w-full">
                <Heart className="w-4 h-4" />
                Donate Now
              </Button>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}
