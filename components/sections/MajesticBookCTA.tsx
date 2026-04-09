'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Phone, EnvelopeSimple } from '@phosphor-icons/react'

export default function MajesticBookCTA() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://www.rewaya-resorts.com/images/gallery/swim1.webp"
          alt="Rewaya Majestic pools"
          fill
          className="object-cover"
          unoptimized
        />
        <div className="absolute inset-0 bg-ocean-700/85" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: 'spring', stiffness: 80, damping: 20 }}
        >
          <p className="text-ocean-200 text-xs font-semibold tracking-[0.3em] uppercase mb-5">Start Planning</p>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-white leading-tight tracking-tight mb-6">
            Your Red Sea stay
            <br />starts here.
          </h2>
          <p className="text-white/70 text-lg leading-relaxed mb-10 max-w-lg mx-auto">
            Book directly for the best rates. Breakfast included. Private beach access from day one.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link
              href="/majestic/book"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-ocean-700 font-semibold rounded-xl text-sm tracking-wide hover:bg-sand-50 transition-colors active:scale-[0.98] shadow-lg group"
            >
              Reserve a Room
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="tel:+201220541333"
              className="inline-flex items-center gap-2 px-8 py-4 border border-white/30 text-white font-semibold rounded-xl text-sm tracking-wide hover:bg-white/10 transition-colors active:scale-[0.98]"
            >
              <Phone size={16} weight="fill" />
              +20 122 054 1333
            </a>
          </div>

          <a
            href="mailto:reservation.maj@rewaya-resorts.com"
            className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm transition-colors"
          >
            <EnvelopeSimple size={15} />
            reservation.maj@rewaya-resorts.com
          </a>
        </motion.div>
      </div>
    </section>
  )
}
