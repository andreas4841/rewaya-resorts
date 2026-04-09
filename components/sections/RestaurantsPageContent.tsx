'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import { ForkKnife, Clock, Star } from '@phosphor-icons/react'

const restaurants = [
  {
    name: 'Majesty Restaurant',
    cuisine: 'Main Buffet',
    flag: '🌍',
    description: 'The resort\'s central dining venue. Open for breakfast, lunch, and dinner, the Majesty serves rotating international buffets with live cooking stations, fresh salads, and daily specials.',
    hours: 'Breakfast 7–10am, Lunch 12:30–2:30pm, Dinner 7–10pm',
    highlights: ['International buffet', 'Live cooking stations', 'Children\'s menu', 'Dietary options available'],
    image: 'https://www.rewaya-resorts.com/images/restaurant/1.webp',
    featured: true,
  },
  {
    name: 'La Casa',
    cuisine: 'Mexican',
    flag: '🇲🇽',
    description: 'Lively and colourful, La Casa brings Mexican street food and slow-cooked classics to the Red Sea. Expect tacos, enchiladas, fajitas, fresh guacamole, and frozen margaritas.',
    hours: 'Dinner 7–11pm',
    highlights: ['Tacos & enchiladas', 'Fresh guacamole', 'Frozen margaritas', 'Vegetarian options'],
    image: 'https://www.rewaya-resorts.com/images/restaurant/2.webp',
    featured: false,
  },
  {
    name: 'Shahrzad',
    cuisine: 'Lebanese',
    flag: '🇱🇧',
    description: 'Named after the legendary storyteller of the Arabian Nights, Shahrzad serves authentic Lebanese mezze, charcoal-grilled kebabs, and freshly baked flatbreads in a warm, lantern-lit setting.',
    hours: 'Dinner 7–11pm',
    highlights: ['Mezze platters', 'Charcoal-grilled meats', 'Fresh flatbreads', 'Arak & Lebanese wine'],
    image: 'https://www.rewaya-resorts.com/images/restaurant/3.webp',
    featured: false,
  },
  {
    name: 'Novella',
    cuisine: 'Italian',
    flag: '🇮🇹',
    description: 'Handmade pasta, wood-fired pizza, and classic Italian desserts served with a Red Sea view. Novella is the resort\'s most romantic dining option, ideal for anniversary dinners.',
    hours: 'Dinner 7–11pm',
    highlights: ['Handmade pasta', 'Wood-fired pizza', 'Tiramisu & panna cotta', 'Italian wine list'],
    image: 'https://www.rewaya-resorts.com/images/restaurant/4.webp',
    featured: false,
  },
  {
    name: 'Red Dragon',
    cuisine: 'Chinese',
    flag: '🇨🇳',
    description: 'Wok-fired dishes, dim sum baskets, and Cantonese classics in the resort\'s most atmospheric dining room. Red Dragon is richly decorated and beloved for its Peking duck.',
    hours: 'Dinner 7–11pm',
    highlights: ['Dim sum', 'Peking duck', 'Wok-fired dishes', 'Jasmine tea service'],
    image: 'https://www.rewaya-resorts.com/images/restaurant/5.webp',
    featured: false,
  },
  {
    name: 'H.S. Restaurant',
    cuisine: 'Seafood',
    flag: '🐟',
    description: 'The freshest catch from the Red Sea, prepared simply and expertly. Grilled whole fish, prawn platters, and daily specials based on what arrived that morning from local fishermen.',
    hours: 'Lunch 12–3pm, Dinner 7–11pm',
    highlights: ['Daily catch specials', 'Grilled whole fish', 'Prawn & lobster', 'Sea view terrace'],
    image: 'https://www.rewaya-resorts.com/images/restaurant/6.webp',
    featured: false,
  },
  {
    name: 'Taj Restaurant',
    cuisine: 'Indian',
    flag: '🇮🇳',
    description: 'Aromatic curries, tandoori specialties, and freshly baked naan. The Taj brings the depth and warmth of Indian cuisine to the coast, with dishes spanning north and south traditions.',
    hours: 'Dinner 7–11pm',
    highlights: ['Butter chicken & biryani', 'Tandoori specialties', 'Fresh naan & paratha', 'Mango lassi'],
    image: 'https://www.rewaya-resorts.com/images/restaurant/7.webp',
    featured: false,
  },
]

export default function RestaurantsPageContent() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <div className="bg-sand-50 min-h-[100dvh]">
      {/* Header */}
      <div className="bg-ink-900 pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 80, damping: 20 }}
          >
            <p className="text-ocean-400 text-xs font-semibold tracking-[0.3em] uppercase mb-4">Rewaya Majestic</p>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white tracking-tight leading-tight mb-4">
              Seven Restaurants
            </h1>
            <p className="text-white/60 text-lg max-w-xl">
              From buffet breakfast to late-night Lebanese mezze, the resort covers seven distinct cuisines without ever leaving the grounds.
            </p>
          </motion.div>
        </div>
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-6 py-20">
        {/* Featured restaurant */}
        <motion.div
          className="rounded-3xl overflow-hidden bg-white shadow-ink mb-8 grid grid-cols-1 lg:grid-cols-2"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: 'spring', stiffness: 80, damping: 20 }}
        >
          <div className="relative h-72 lg:h-auto min-h-[360px]">
            <Image src={restaurants[0].image} alt={restaurants[0].name} fill className="object-cover" unoptimized />
            <span className="absolute top-5 left-5 text-xs font-semibold px-3 py-1.5 rounded-full bg-ocean-600 text-white">Main Restaurant</span>
          </div>
          <div className="p-10 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-2">
              <ForkKnife size={16} weight="fill" className="text-ocean-500" />
              <span className="text-ocean-600 text-xs font-semibold tracking-widest uppercase">{restaurants[0].cuisine}</span>
            </div>
            <h2 className="font-display text-3xl font-bold text-ink-900 mb-4">{restaurants[0].name}</h2>
            <p className="text-ink-600 leading-relaxed mb-6">{restaurants[0].description}</p>
            <div className="flex items-center gap-2 text-sm text-ink-500 mb-6">
              <Clock size={15} className="text-ocean-500" />
              {restaurants[0].hours}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {restaurants[0].highlights.map((h) => (
                <div key={h} className="flex items-center gap-2 text-sm text-ink-600">
                  <div className="w-1.5 h-1.5 rounded-full bg-ocean-500 shrink-0" />
                  {h}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Grid of remaining restaurants */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {restaurants.slice(1).map((r, i) => (
            <motion.div
              key={r.name}
              className="rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-ink transition-all duration-300 group"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08 + 0.2, type: 'spring', stiffness: 80, damping: 20 }}
            >
              <div className="relative h-52 overflow-hidden">
                <Image src={r.image} alt={r.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" unoptimized />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/50 to-transparent" />
                <span className="absolute bottom-4 left-4 text-xs font-semibold px-2.5 py-1 rounded-full bg-ocean-600 text-white">{r.cuisine}</span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-bold text-ink-900 mb-2">{r.name}</h3>
                <p className="text-ink-500 text-sm leading-relaxed mb-4">{r.description}</p>
                <div className="flex items-center gap-2 text-xs text-ink-400">
                  <Clock size={13} className="text-ocean-500" />
                  {r.hours}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
