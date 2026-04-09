'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, Phone } from '@phosphor-icons/react'

const slides = [
  {
    src: 'https://www.rewaya-resorts.com/images/gallery/BEACH.webp',
    label: 'Private Beach',
  },
  {
    src: 'https://www.rewaya-resorts.com/images/gallery/swim1.webp',
    label: 'Swimming Pools',
  },
  {
    src: 'https://www.rewaya-resorts.com/images/gallery/ROOM1.webp',
    label: 'Luxury Rooms',
  },
]

export default function MajesticHero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={ref} className="relative min-h-[100dvh] overflow-hidden">
      {/* Parallax background */}
      <motion.div className="absolute inset-0" style={{ y }}>
        <Image
          src="https://www.rewaya-resorts.com/images/gallery/BEACH.webp"
          alt="Rewaya Majestic Resort — Red Sea private beach"
          fill
          className="object-cover"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-900/85 via-ink-900/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-transparent to-ink-900/30" />
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col justify-center min-h-[100dvh] pt-24 pb-16"
        style={{ opacity }}
      >
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <p className="text-ocean-400 text-xs font-semibold tracking-[0.3em] uppercase mb-5">
              Hurghada, Red Sea — Egypt
            </p>
          </motion.div>

          <motion.h1
            className="font-display text-5xl md:text-7xl font-bold text-white leading-[1.0] tracking-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, type: 'spring', stiffness: 80, damping: 20 }}
          >
            Rewaya
            <br />
            <span className="text-gradient-ocean">Majestic</span>
            <br />
            Resort
          </motion.h1>

          <motion.p
            className="text-white/70 text-lg leading-relaxed mb-10 max-w-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
          >
            751 rooms. 7 restaurants. Private beach. Aqua park. Spa. All on 45,000m2 of Red Sea
            coastline, 20km north of Hurghada International Airport.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            <Link
              href="/majestic/book"
              className="px-8 py-4 bg-ocean-600 hover:bg-ocean-700 text-white font-semibold rounded-xl text-sm tracking-wide transition-all duration-200 shadow-ocean hover:shadow-lg active:scale-[0.98] active:-translate-y-px"
            >
              Book Your Stay
            </Link>
            <a
              href="tel:+201220541333"
              className="px-8 py-4 glass text-white font-semibold rounded-xl text-sm tracking-wide transition-all duration-200 hover:bg-white/15 active:scale-[0.98] flex items-center gap-2"
            >
              <Phone size={16} weight="fill" />
              Call Us
            </a>
          </motion.div>

          {/* Quick stats */}
          <motion.div
            className="flex flex-wrap gap-8 mt-14 pt-8 border-t border-white/15"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.6 }}
          >
            {[
              { value: '751', label: 'Rooms & Suites' },
              { value: '7', label: 'Restaurants' },
              { value: '45k', label: 'sqm Resort' },
              { value: '5★', label: 'Rating' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-white/40 text-xs tracking-wide mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
      >
        <span className="text-white/40 text-xs tracking-[0.2em] uppercase">Explore</span>
        <ArrowDown size={18} className="text-white/40" />
      </motion.div>
    </section>
  )
}
