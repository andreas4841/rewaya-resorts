'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  Waves, Barbell, Sparkle, FirstAid, ShoppingCart, Taxi,
  WifiHigh, CreditCard, Baby, GameController, MusicNote, Sun
} from '@phosphor-icons/react'

const amenities = [
  { icon: Waves, label: 'Aqua Park', desc: 'Water slides, pools, and a dedicated children\'s pool' },
  { icon: Sun, label: 'Private Beach', desc: 'Sun loungers, umbrellas, and beach bar on the Red Sea' },
  { icon: Sparkle, label: 'Spa & Wellness', desc: 'Full-body massages, sauna, Turkish bath, and Jacuzzi' },
  { icon: Barbell, label: 'Fitness Center', desc: 'Fully equipped gym, aerobics classes, and water sports' },
  { icon: Baby, label: 'Kids Club', desc: 'Supervised children\'s activities, playground, and game room' },
  { icon: MusicNote, label: 'Entertainment', desc: 'Live shows, nightclub, animation team, and DJ nights' },
  { icon: WifiHigh, label: 'Free Wi-Fi', desc: 'High-speed internet throughout the resort' },
  { icon: FirstAid, label: '24-Hour Doctor', desc: 'On-call physician available at all hours' },
  { icon: CreditCard, label: 'Currency Exchange', desc: 'ATM and currency exchange at the front desk' },
  { icon: ShoppingCart, label: 'Shops & Salon', desc: 'Souvenir shop, jewellery, beauty salon, and barber' },
  { icon: Taxi, label: 'Airport Transfer', desc: 'Limousine and shuttle service, 20km from the airport' },
  { icon: GameController, label: 'Sports & Games', desc: 'Table tennis, billiards, darts, and windsurfing' },
]

export default function MajesticAmenities() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="py-24 bg-ink-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: 'spring', stiffness: 80, damping: 20 }}
        >
          <p className="text-ocean-400 text-xs font-semibold tracking-[0.3em] uppercase mb-3">Facilities</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
            Everything on-site.
            <br />
            Nothing missing.
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {amenities.map(({ icon: Icon, label, desc }, i) => (
            <motion.div
              key={label}
              className="glass rounded-2xl p-5 group hover:bg-white/12 transition-colors duration-300"
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.05, type: 'spring', stiffness: 80, damping: 20 }}
            >
              <div className="w-10 h-10 rounded-xl bg-ocean-600/20 flex items-center justify-center mb-4 group-hover:bg-ocean-600/30 transition-colors">
                <Icon size={20} weight="fill" className="text-ocean-400" />
              </div>
              <h3 className="font-display text-sm font-semibold text-white mb-1.5">{label}</h3>
              <p className="text-white/45 text-xs leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
