'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import {
  Waves, Barbell, Sparkle, FirstAid, ShoppingCart, Taxi,
  WifiHigh, CreditCard, Baby, GameController, MusicNote, Sun,
  Bathtub, Wind, Scissors, HandHeart, Timer, Star
} from '@phosphor-icons/react'

const sections = [
  {
    title: 'Beach & Pools',
    image: 'https://www.rewaya-resorts.com/images/gallery/BEACH.webp',
    description: 'The resort\'s private beach stretches along the Red Sea with sun loungers, beach umbrellas, and a dedicated beach bar. Three outdoor pools include an aqua park with water slides and a children\'s pool.',
    items: [
      { icon: Sun, label: 'Private beach with sun loungers' },
      { icon: Waves, label: 'Aqua park with water slides' },
      { icon: Waves, label: 'Outdoor heated swimming pools' },
      { icon: Baby, label: 'Dedicated children\'s pool' },
    ],
  },
  {
    title: 'Spa & Wellness',
    image: 'https://www.rewaya-resorts.com/images/gallery/g1.webp',
    description: 'The resort\'s full-service spa offers massages, Turkish bath, sauna, steam room, and Jacuzzi. A full menu of body treatments, facials, and beauty services is available daily.',
    items: [
      { icon: Sparkle, label: 'Full-body and couples massages' },
      { icon: Bathtub, label: 'Turkish bath and sauna' },
      { icon: Wind, label: 'Steam room and Jacuzzi' },
      { icon: Scissors, label: 'Beauty salon and barber' },
    ],
  },
  {
    title: 'Fitness & Sports',
    image: 'https://www.rewaya-resorts.com/images/gallery/swim2.webp',
    description: 'The fitness center is fully equipped with modern machines and free weights. Aerobics classes run daily. Water sports including snorkeling, windsurfing, and diving are available from the beach.',
    items: [
      { icon: Barbell, label: 'Fully equipped fitness center' },
      { icon: HandHeart, label: 'Daily aerobics classes' },
      { icon: Waves, label: 'Snorkeling and windsurfing' },
      { icon: GameController, label: 'Table tennis, billiards, darts' },
    ],
  },
  {
    title: 'Entertainment & Kids',
    image: 'https://www.rewaya-resorts.com/images/gallery/e1.webp',
    description: 'The animation team runs a daily program of activities for adults and children. The kids club offers supervised entertainment, a playground, and a dedicated game room. Evenings feature live shows and DJ nights.',
    items: [
      { icon: MusicNote, label: 'Live shows and DJ nights' },
      { icon: Baby, label: 'Supervised kids club' },
      { icon: GameController, label: 'Children\'s game room' },
      { icon: Star, label: 'Daily animation program' },
    ],
  },
  {
    title: 'Services & Conveniences',
    image: 'https://www.rewaya-resorts.com/images/gallery/r1.webp',
    description: 'The resort offers everything you need without leaving the grounds: 24-hour reception, multilingual staff, currency exchange, ATM, souvenir shops, jewellery, Wi-Fi throughout, and an on-call doctor.',
    items: [
      { icon: FirstAid, label: '24-hour on-call doctor' },
      { icon: WifiHigh, label: 'Free Wi-Fi throughout resort' },
      { icon: CreditCard, label: 'Currency exchange and ATM' },
      { icon: Taxi, label: 'Airport limousine and shuttle' },
    ],
  },
]

export default function AmenitiesPageContent() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <div className="bg-sand-50 min-h-[100dvh]">
      {/* Header */}
      <div className="bg-ink-900 pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 80, damping: 20 }}>
            <p className="text-ocean-400 text-xs font-semibold tracking-[0.3em] uppercase mb-4">Rewaya Majestic</p>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white tracking-tight mb-4">Amenities</h1>
            <p className="text-white/60 text-lg max-w-xl">
              Beach, spa, pools, sports, entertainment, and full hotel services. Everything on-site, nothing missing.
            </p>
          </motion.div>
        </div>
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-6 py-20 space-y-16">
        {sections.map((section, i) => (
          <motion.div
            key={section.title}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.1, type: 'spring', stiffness: 80, damping: 20 }}
          >
            <div className="relative h-72 rounded-3xl overflow-hidden shadow-ink">
              <Image src={section.image} alt={section.title} fill className="object-cover" unoptimized />
            </div>
            <div>
              <p className="text-ocean-600 text-xs font-semibold tracking-[0.3em] uppercase mb-3">Facilities</p>
              <h2 className="font-display text-3xl font-bold text-ink-900 mb-4">{section.title}</h2>
              <p className="text-ink-600 leading-relaxed mb-8">{section.description}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {section.items.map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-start gap-3 p-4 bg-white rounded-2xl border border-sand-200">
                    <div className="w-9 h-9 rounded-xl bg-ocean-50 flex items-center justify-center shrink-0">
                      <Icon size={18} weight="fill" className="text-ocean-600" />
                    </div>
                    <span className="text-sm text-ink-700 font-medium leading-snug pt-1.5">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
