'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ForkKnife } from '@phosphor-icons/react'

const restaurants = [
  {
    name: 'Majesty Restaurant',
    cuisine: 'Main Buffet',
    description: 'The resort\'s central dining hall. Breakfast, lunch, and dinner buffets spanning international cuisine, fresh seafood, and daily specials.',
    image: 'https://www.rewaya-resorts.com/images/restaurant/1.webp',
  },
  {
    name: 'La Casa',
    cuisine: 'Mexican',
    description: 'Vibrant flavours from Mexico. Tacos, enchiladas, grilled meats, and fresh guacamole in a warm, colourful setting.',
    image: 'https://www.rewaya-resorts.com/images/restaurant/2.webp',
  },
  {
    name: 'Shahrzad',
    cuisine: 'Lebanese',
    description: 'Authentic mezze, grilled kebabs, and Lebanese flatbreads. Named after the legendary storyteller, every dish has a tale.',
    image: 'https://www.rewaya-resorts.com/images/restaurant/3.webp',
  },
  {
    name: 'Novella',
    cuisine: 'Italian',
    description: 'Handmade pasta, wood-fired pizza, and classic Italian desserts. The Red Sea view makes every course better.',
    image: 'https://www.rewaya-resorts.com/images/restaurant/4.webp',
  },
  {
    name: 'Red Dragon',
    cuisine: 'Chinese',
    description: 'Wok-fired dishes, dim sum, and Cantonese classics. The resort\'s most atmospheric dining room.',
    image: 'https://www.rewaya-resorts.com/images/restaurant/5.webp',
  },
  {
    name: 'H.S. Restaurant',
    cuisine: 'Seafood',
    description: 'The freshest catch from the Red Sea. Grilled, steamed, or raw — served with a view of the water it came from.',
    image: 'https://www.rewaya-resorts.com/images/restaurant/6.webp',
  },
  {
    name: 'Taj Restaurant',
    cuisine: 'Indian',
    description: 'Aromatic curries, tandoori specialties, and freshly baked naan. The subcontinent\'s finest flavours on the Red Sea coast.',
    image: 'https://www.rewaya-resorts.com/images/restaurant/7.webp',
  },
]

export default function MajesticDining() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="py-24 bg-sand-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ type: 'spring', stiffness: 80, damping: 20 }}
          >
            <p className="text-ocean-600 text-xs font-semibold tracking-[0.3em] uppercase mb-3">Dining</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-ink-900 tracking-tight leading-tight">
              Seven restaurants.<br />Seven cuisines.
            </h2>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.3 }}>
            <Link
              href="/majestic/restaurants"
              className="inline-flex items-center gap-2 text-ocean-600 font-semibold text-sm hover:text-ocean-700 transition-colors group"
            >
              View all restaurants
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>

        {/* Horizontal scroll on mobile, 4-col grid on desktop */}
        <div className="flex md:grid md:grid-cols-4 gap-5 overflow-x-auto pb-4 md:overflow-visible md:pb-0 -mx-6 px-6 md:mx-0 md:px-0">
          {restaurants.map((r, i) => (
            <motion.div
              key={r.name}
              className="shrink-0 w-64 md:w-auto rounded-2xl overflow-hidden bg-white border border-sand-200/80 shadow-sm hover:shadow-ink transition-all duration-300 group"
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.07, type: 'spring', stiffness: 80, damping: 20 }}
            >
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={r.image}
                  alt={r.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/40 to-transparent" />
                <span className="absolute bottom-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full bg-ocean-600 text-white">
                  {r.cuisine}
                </span>
              </div>
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <ForkKnife size={14} weight="fill" className="text-ocean-500 shrink-0" />
                  <h3 className="font-display text-sm font-semibold text-ink-900">{r.name}</h3>
                </div>
                <p className="text-ink-500 text-xs leading-relaxed">{r.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
