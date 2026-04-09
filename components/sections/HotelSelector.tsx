'use client'

import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Clock } from '@phosphor-icons/react'

const hotels = [
  {
    name: 'Rewaya Majestic',
    tagline: 'Where the Red Sea meets grand hospitality',
    description: '751 rooms across 6 floors, 45,000m2 of resort grounds, 20km north of Hurghada. The flagship property of the Rewaya collection.',
    href: '/majestic',
    image: 'https://www.rewaya-resorts.com/images/gallery/BEACH.webp',
    badge: 'Open Now',
    badgeColor: 'bg-ocean-600',
    accent: 'ocean',
    stats: [
      { value: '751', label: 'Rooms' },
      { value: '6', label: 'Floors' },
      { value: '7', label: 'Restaurants' },
    ],
    available: true,
  },
  {
    name: 'Rewaya Inn',
    tagline: 'A new chapter on the coast',
    description: 'A boutique Red Sea experience is being crafted for you. Something more intimate, more personal.',
    href: '/',
    image: 'https://www.rewaya-resorts.com/images/gallery/swim1.webp',
    badge: 'Coming Soon',
    badgeColor: 'bg-gold-500',
    accent: 'gold',
    stats: [],
    available: false,
  },
  {
    name: 'Rewaya Luxury',
    tagline: 'Defined by stillness and space',
    description: 'The Rewaya Luxury collection is reserved for those who seek a different kind of excellence. Details follow.',
    href: '/',
    image: 'https://www.rewaya-resorts.com/images/gallery/ROOM1.webp',
    badge: 'Coming Soon',
    badgeColor: 'bg-gold-500',
    accent: 'gold',
    stats: [],
    available: false,
  },
]

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 80, damping: 20 } },
}

export default function HotelSelector() {
  return (
    <div className="relative min-h-[100dvh] bg-ink-900 overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <Image
          src="https://www.rewaya-resorts.com/images/gallery/BEACH2.webp"
          alt="Red Sea coastline"
          fill
          className="object-cover"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/80 via-ink-900/60 to-ink-900/95" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">
        {/* Header */}
        <motion.div
          className="mb-16 max-w-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.2 }}
        >
          <p className="text-ocean-400 text-xs font-semibold tracking-[0.3em] uppercase mb-4">Red Sea Collection</p>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white leading-[1.05] tracking-tight mb-6">
            Choose your
            <br />
            <span className="text-gradient-ocean">Rewaya.</span>
          </h1>
          <p className="text-white/60 text-lg leading-relaxed">
            Three resorts, three personalities, one coastline. Select a property to begin.
          </p>
        </motion.div>

        {/* Hotel cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {hotels.map((hotel) => (
            <motion.div key={hotel.name} variants={cardVariants}>
              <Link
                href={hotel.href}
                className={`group block relative overflow-hidden rounded-2xl border border-white/10 transition-all duration-500 ${
                  hotel.available
                    ? 'hover:border-ocean-500/50 hover:shadow-ocean cursor-pointer'
                    : 'cursor-default opacity-80'
                }`}
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={hotel.image}
                    alt={hotel.name}
                    fill
                    className={`object-cover transition-transform duration-700 ${hotel.available ? 'group-hover:scale-105' : ''}`}
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/30 to-transparent" />
                  <span className={`absolute top-4 left-4 text-xs font-semibold px-3 py-1 rounded-full text-white ${hotel.badgeColor}`}>
                    {hotel.badge}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 bg-ink-800/80 backdrop-blur-sm">
                  <h2 className="font-display text-xl font-bold text-white mb-1">{hotel.name}</h2>
                  <p className="text-ocean-400 text-xs font-medium tracking-wide mb-3">{hotel.tagline}</p>
                  <p className="text-white/50 text-sm leading-relaxed mb-5">{hotel.description}</p>

                  {hotel.available && hotel.stats.length > 0 && (
                    <div className="flex gap-6 mb-5 pt-4 border-t border-white/10">
                      {hotel.stats.map((stat) => (
                        <div key={stat.label}>
                          <div className="text-white font-bold text-lg leading-none">{stat.value}</div>
                          <div className="text-white/40 text-xs mt-1">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className={`flex items-center gap-2 text-sm font-semibold transition-colors ${
                    hotel.available ? 'text-ocean-400 group-hover:text-ocean-300' : 'text-white/30'
                  }`}>
                    {hotel.available ? (
                      <>
                        <span>Explore resort</span>
                        <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                      </>
                    ) : (
                      <>
                        <Clock size={16} />
                        <span>Coming soon</span>
                      </>
                    )}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
