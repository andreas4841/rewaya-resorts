'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { List, X, Phone, EnvelopeSimple } from '@phosphor-icons/react'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/majestic', label: 'Majestic' },
  { href: '/majestic/rooms', label: 'Rooms' },
  { href: '/majestic/restaurants', label: 'Dining' },
  { href: '/majestic/amenities', label: 'Amenities' },
  { href: '/majestic/gallery', label: 'Gallery' },
  { href: '/majestic/book', label: 'Book Now' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  const isHome = pathname === '/'

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled || !isHome
            ? 'glass-light shadow-ink'
            : 'bg-transparent'
        }`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 120, damping: 20, delay: 0.1 }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-18">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-ocean-600 flex items-center justify-center shadow-ocean">
              <span className="text-white font-display font-bold text-sm tracking-wider">R</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className={`font-display font-semibold text-sm tracking-[0.15em] uppercase transition-colors ${scrolled || !isHome ? 'text-ink-900' : 'text-white'}`}>
                Rewaya
              </span>
              <span className={`font-display font-light text-[10px] tracking-[0.25em] uppercase transition-colors ${scrolled || !isHome ? 'text-ink-600' : 'text-white/70'}`}>
                Resorts
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.slice(0, -1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium tracking-wide transition-colors relative group ${
                  scrolled || !isHome ? 'text-ink-700 hover:text-ocean-600' : 'text-white/80 hover:text-white'
                }`}
              >
                {link.label}
                <span className={`absolute -bottom-1 left-0 h-px w-0 group-hover:w-full transition-all duration-300 ${
                  pathname === link.href ? 'w-full bg-ocean-500' : 'bg-ocean-500'
                }`} />
              </Link>
            ))}
            <Link
              href="/majestic/book"
              className="px-5 py-2.5 bg-ocean-600 hover:bg-ocean-700 text-white text-sm font-semibold rounded-lg tracking-wide transition-all duration-200 shadow-ocean hover:shadow-lg active:scale-[0.98] active:-translate-y-px"
            >
              Book Now
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setOpen(!open)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${scrolled || !isHome ? 'text-ink-700 hover:bg-sand-100' : 'text-white hover:bg-white/10'}`}
            aria-label="Toggle menu"
          >
            {open ? <X size={24} weight="bold" /> : <List size={24} weight="bold" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-ink-900/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.nav
              className="absolute top-0 right-0 h-full w-72 bg-sand-50 shadow-2xl flex flex-col pt-24 pb-8 px-8"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <div className="flex flex-col gap-1 flex-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.05 + 0.1 }}
                  >
                    <Link
                      href={link.href}
                      className={`block py-3 text-base font-medium border-b border-sand-200 transition-colors ${
                        link.label === 'Book Now'
                          ? 'text-ocean-600 font-semibold'
                          : 'text-ink-700 hover:text-ocean-600'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
              <div className="flex flex-col gap-3 pt-6 border-t border-sand-200">
                <a href="tel:+201220541333" className="flex items-center gap-2 text-sm text-ink-600 hover:text-ocean-600 transition-colors">
                  <Phone size={16} weight="fill" />
                  +20 122 054 1333
                </a>
                <a href="mailto:reservation.maj@rewaya-resorts.com" className="flex items-center gap-2 text-sm text-ink-600 hover:text-ocean-600 transition-colors">
                  <EnvelopeSimple size={16} weight="fill" />
                  reservation.maj@rewaya-resorts.com
                </a>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
