'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import { MapPin, Buildings, Users, Airplane } from '@phosphor-icons/react'

const facts = [
  { icon: MapPin, label: '20km from Hurghada Airport', sub: '15km from city center, 10km from El Gouna' },
  { icon: Buildings, label: '6-floor resort complex', sub: '45,000m2 of grounds and facilities' },
  { icon: Users, label: 'Multilingual staff', sub: '24-hour front desk, concierge, and bell captain' },
  { icon: Airplane, label: 'Airport transfers', sub: 'Limousine service available on request' },
]

export default function MajesticAbout() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="py-24 bg-sand-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ type: 'spring', stiffness: 80, damping: 20 }}
          >
            <p className="text-ocean-600 text-xs font-semibold tracking-[0.3em] uppercase mb-4">About the Resort</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-ink-900 leading-tight tracking-tight mb-6">
              Grand scale,
              <br />
              Red Sea setting.
            </h2>
            <p className="text-ink-600 text-lg leading-relaxed mb-6">
              Rewaya Majestic Resort sits on the northern edge of Hurghada, built across 6 floors with direct access to the Red Sea. The resort was designed to satisfy guests seeking a full-service holiday without compromise.
            </p>
            <p className="text-ink-600 leading-relaxed mb-10">
              From the aqua park and private beach to the spa, seven restaurants, and 24-hour room service, everything you need is within the resort grounds. The Red Sea's coral reefs are minutes away by boat.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {facts.map(({ icon: Icon, label, sub }, i) => (
                <motion.div
                  key={label}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.1 + 0.3, type: 'spring', stiffness: 80, damping: 20 }}
                >
                  <div className="w-9 h-9 rounded-lg bg-ocean-50 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon size={18} weight="fill" className="text-ocean-600" />
                  </div>
                  <div>
                    <div className="text-ink-900 font-medium text-sm">{label}</div>
                    <div className="text-ink-500 text-xs mt-0.5 leading-relaxed">{sub}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image stack */}
          <motion.div
            className="relative h-[520px] hidden lg:block"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.2 }}
          >
            <div className="absolute inset-0 top-8 right-0 w-[88%] rounded-3xl overflow-hidden shadow-ink">
              <Image
                src="https://www.rewaya-resorts.com/images/gallery/swim2.webp"
                alt="Rewaya Majestic pool"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            <div className="absolute bottom-0 left-0 w-[52%] h-[55%] rounded-3xl overflow-hidden shadow-ink border-4 border-sand-50">
              <Image
                src="https://www.rewaya-resorts.com/images/gallery/RV1.webp"
                alt="Rewaya Majestic room"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            {/* Floating stat card */}
            <div className="absolute top-4 left-0 glass-light rounded-2xl px-5 py-4 shadow-ink">
              <div className="font-display text-2xl font-bold text-ink-900">8.4<span className="text-base text-ink-400">/10</span></div>
              <div className="text-ink-500 text-xs mt-0.5">Guest rating</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
