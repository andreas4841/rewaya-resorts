'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Bed, Ruler, Users } from '@phosphor-icons/react'

const rooms = [
  {
    name: 'Standard Room',
    subtitle: 'Sea View',
    description: 'Air-conditioned rooms with flat-screen TV, mini-bar, private bathroom, and terrace overlooking the Red Sea.',
    size: '520 sq ft',
    guests: '2 guests',
    beds: '2 single or 1 double',
    image: 'https://www.rewaya-resorts.com/images/rooms/G1.JPG',
    tag: 'Most Popular',
  },
  {
    name: 'Bungalow',
    subtitle: 'Garden Setting',
    description: 'Spacious ground-floor bungalow with private garden terrace, coffee machine, and full resort access.',
    size: '560 sq ft',
    guests: '2 guests',
    beds: '1 double',
    image: 'https://www.rewaya-resorts.com/images/rooms/G2.JPG',
    tag: null,
  },
  {
    name: 'Family Room',
    subtitle: 'Two Bedrooms',
    description: 'Designed for families: two separate bedrooms, a living area, and in-room washing machine.',
    size: '700 sq ft',
    guests: '4 guests',
    beds: 'Multiple',
    image: 'https://www.rewaya-resorts.com/images/rooms/G3.JPG',
    tag: 'Family Pick',
  },
  {
    name: 'Junior Suite',
    subtitle: 'Premium Upgrade',
    description: 'The resort\'s finest rooms. Elevated views, premium furnishings, extended bathroom, and priority services.',
    size: 'On request',
    guests: '2 guests',
    beds: '1 king',
    image: 'https://www.rewaya-resorts.com/images/rooms/G4.jpg',
    tag: 'Suite',
  },
]

export default function MajesticRoomPreview() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ type: 'spring', stiffness: 80, damping: 20 }}
          >
            <p className="text-ocean-600 text-xs font-semibold tracking-[0.3em] uppercase mb-3">Accommodation</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-ink-900 tracking-tight leading-tight">
              Rooms built for<br />real comfort.
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
          >
            <Link
              href="/majestic/rooms"
              className="inline-flex items-center gap-2 text-ocean-600 font-semibold text-sm hover:text-ocean-700 transition-colors group"
            >
              View all rooms
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>

        {/* Zig-zag layout for first two, then 2-col for last two */}
        <div className="space-y-6">
          {/* First row: large + small */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {rooms.slice(0, 2).map((room, i) => (
              <motion.div
                key={room.name}
                className={`relative rounded-2xl overflow-hidden group cursor-pointer ${i === 0 ? 'md:col-span-3' : 'md:col-span-2'}`}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.12, type: 'spring', stiffness: 80, damping: 20 }}
              >
                <div className={`relative overflow-hidden ${i === 0 ? 'h-80' : 'h-80'}`}>
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-ink-900/20 to-transparent" />
                  {room.tag && (
                    <span className="absolute top-4 left-4 text-xs font-semibold px-3 py-1 rounded-full bg-ocean-600 text-white">
                      {room.tag}
                    </span>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-ocean-400 text-xs font-medium tracking-widest uppercase mb-1">{room.subtitle}</p>
                    <h3 className="font-display text-xl font-bold text-white mb-2">{room.name}</h3>
                    <p className="text-white/60 text-sm leading-relaxed mb-4 hidden md:block">{room.description}</p>
                    <div className="flex items-center gap-5 text-white/50 text-xs">
                      <span className="flex items-center gap-1.5"><Ruler size={13} />{room.size}</span>
                      <span className="flex items-center gap-1.5"><Users size={13} />{room.guests}</span>
                      <span className="flex items-center gap-1.5"><Bed size={13} />{room.beds}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Second row: small + large */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {rooms.slice(2, 4).map((room, i) => (
              <motion.div
                key={room.name}
                className={`relative rounded-2xl overflow-hidden group cursor-pointer ${i === 0 ? 'md:col-span-2' : 'md:col-span-3'}`}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.12 + 0.2, type: 'spring', stiffness: 80, damping: 20 }}
              >
                <div className="relative h-72 overflow-hidden">
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-ink-900/20 to-transparent" />
                  {room.tag && (
                    <span className="absolute top-4 left-4 text-xs font-semibold px-3 py-1 rounded-full bg-gold-500 text-white">
                      {room.tag}
                    </span>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-ocean-400 text-xs font-medium tracking-widest uppercase mb-1">{room.subtitle}</p>
                    <h3 className="font-display text-xl font-bold text-white mb-2">{room.name}</h3>
                    <div className="flex items-center gap-5 text-white/50 text-xs">
                      <span className="flex items-center gap-1.5"><Ruler size={13} />{room.size}</span>
                      <span className="flex items-center gap-1.5"><Users size={13} />{room.guests}</span>
                      <span className="flex items-center gap-1.5"><Bed size={13} />{room.beds}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          className="mt-10 text-center"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
        >
          <Link
            href="/majestic/book"
            className="inline-flex items-center gap-2 px-8 py-4 bg-ocean-600 hover:bg-ocean-700 text-white font-semibold rounded-xl text-sm tracking-wide transition-all duration-200 shadow-ocean hover:shadow-lg active:scale-[0.98]"
          >
            Book a Room
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
