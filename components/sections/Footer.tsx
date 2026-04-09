import Link from 'next/link'
import { Phone, EnvelopeSimple, MapPin, InstagramLogo, FacebookLogo } from '@phosphor-icons/react/dist/ssr'

const footerLinks = {
  'Rewaya Majestic': [
    { label: 'Rooms & Suites', href: '/majestic/rooms' },
    { label: 'Dining', href: '/majestic/restaurants' },
    { label: 'Amenities', href: '/majestic/amenities' },
    { label: 'Gallery', href: '/majestic/gallery' },
    { label: 'Book a Room', href: '/majestic/book' },
  ],
  'Coming Soon': [
    { label: 'Rewaya Inn', href: '/' },
    { label: 'Rewaya Luxury', href: '/' },
  ],
  'Contact': [],
}

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-white">
      {/* CTA strip */}
      <div className="bg-ocean-600 px-6 py-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl font-semibold text-white">Ready for the Red Sea?</h3>
            <p className="text-white/70 text-sm mt-1">Reserve your stay at Rewaya Majestic. Rates include breakfast and beach access.</p>
          </div>
          <Link
            href="/majestic/book"
            className="shrink-0 px-8 py-3.5 bg-white text-ocean-700 font-semibold rounded-lg text-sm tracking-wide hover:bg-sand-50 transition-colors active:scale-[0.98]"
          >
            Book Your Stay
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-ocean-600 flex items-center justify-center">
              <span className="text-white font-display font-bold text-sm">R</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-semibold text-sm tracking-[0.15em] uppercase text-white">Rewaya</span>
              <span className="font-display font-light text-[10px] tracking-[0.25em] uppercase text-white/50">Resorts</span>
            </div>
          </div>
          <p className="text-white/50 text-sm leading-relaxed max-w-[220px]">
            Three distinct experiences on Egypt's Red Sea coast. One resort group, built for every kind of traveler.
          </p>
          <div className="flex gap-3 mt-6">
            <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-ocean-600 flex items-center justify-center transition-colors">
              <InstagramLogo size={18} weight="fill" />
            </a>
            <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-ocean-600 flex items-center justify-center transition-colors">
              <FacebookLogo size={18} weight="fill" />
            </a>
          </div>
        </div>

        {/* Majestic links */}
        <div>
          <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/40 mb-5">Rewaya Majestic</h4>
          <ul className="flex flex-col gap-3">
            {footerLinks['Rewaya Majestic'].map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-white/60 hover:text-white transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Coming soon */}
        <div>
          <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/40 mb-5">Collection</h4>
          <ul className="flex flex-col gap-3">
            {footerLinks['Coming Soon'].map((link) => (
              <li key={link.label} className="flex items-center gap-2">
                <span className="text-sm text-white/30">{link.label}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-gold-500/20 text-gold-400 font-medium tracking-wide">Soon</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/40 mb-5">Contact</h4>
          <ul className="flex flex-col gap-4">
            <li>
              <a href="tel:+201220541333" className="flex items-start gap-3 text-sm text-white/60 hover:text-white transition-colors group">
                <Phone size={16} weight="fill" className="mt-0.5 shrink-0 text-ocean-400 group-hover:text-ocean-300" />
                +20 122 054 1333
              </a>
            </li>
            <li>
              <a href="mailto:reservation.maj@rewaya-resorts.com" className="flex items-start gap-3 text-sm text-white/60 hover:text-white transition-colors group">
                <EnvelopeSimple size={16} weight="fill" className="mt-0.5 shrink-0 text-ocean-400 group-hover:text-ocean-300" />
                reservation.maj@rewaya-resorts.com
              </a>
            </li>
            <li>
              <div className="flex items-start gap-3 text-sm text-white/60">
                <MapPin size={16} weight="fill" className="mt-0.5 shrink-0 text-ocean-400" />
                <span>Km12 Ahyaa Road, Hurghada, Red Sea Governorate, Egypt</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 px-6 py-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/30">
          <span>2025 Rewaya Resorts. All rights reserved.</span>
          <span>Hurghada, Egypt — Red Sea Governorate</span>
        </div>
      </div>
    </footer>
  )
}
