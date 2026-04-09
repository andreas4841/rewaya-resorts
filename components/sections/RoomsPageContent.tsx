'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Bed, Ruler, Users, WifiHigh, Snowflake, Television, ArrowRight } from '@phosphor-icons/react'

const rooms = [
  {
    name: 'Standard Room',
    subtitle: 'Sea View',
    description: 'Our most popular room category. Fully air-conditioned with a flat-screen TV, mini-fridge-bar, private bathroom with shower, and a furnished terrace overlooking the Red Sea.',
    size: '520 sq ft',
    guests: '2 guests',
    beds: '2 single beds or 1 double',
    image: 'https://www.rewaya-resorts.com/images/rooms/G1.JPG',
    tag: 'Most Popular',
    tagColor: 'bg-ocean-600',
    features: ['Sea view terrace', 'Mini-fridge bar', 'Flat-screen TV', 'Air conditioning', 'Safety deposit box', 'Free Wi-Fi'],
  },
  {
    name: 'Bungalow',
    subtitle: 'Garden Setting',
    description: 'Ground-floor bungalows set within the resort gardens. Each unit has a private terrace, coffee machine, and garden furniture — perfect for couples seeking a quieter stay.',
    size: '560 sq ft',
    guests: '2 guests',
    beds: '1 double bed',
    image: 'https://www.rewaya-resorts.com/images/rooms/G2.JPG',
    tag: null,
    tagColor: '',
    features: ['Private garden terrace', 'Coffee machine', 'Garden furniture', 'Air conditioning', 'Mini-fridge bar', 'Free Wi-Fi'],
  },
  {
    name: 'Family Room',
    subtitle: 'Two Bedrooms',
    description: 'Designed for families travelling together. Two fully furnished bedrooms, a shared living area, and an in-room washing machine to keep longer stays comfortable.',
    size: '700 sq ft',
    guests: 'Up to 4 guests',
    beds: 'Multiple beds',
    image: 'https://www.rewaya-resorts.com/images/rooms/G3.JPG',
    tag: 'Family Pick',
    tagColor: 'bg-ocean-600',
    features: ['Two separate bedrooms', 'In-room washing machine', 'Living area', 'Air conditioning', 'Multiple TVs', 'Free Wi-Fi'],
  },
  {
    name: 'Junior Suite',
    subtitle: 'Premium Upgrade',
    description: 'The resort\'s finest accommodation. Elevated floor placement, king-size bed, premium bathroom with soaking tub, upgraded minibar, and access to priority services throughout your stay.',
    size: 'On request',
    guests: '2 guests',
    beds: '1 king-size bed',
    image: 'https://www.rewaya-resorts.com/images/rooms/G4.jpg',
    tag: 'Suite',
    tagColor: 'bg-gold-500',
    features: ['King-size bed', 'Soaking bathtub', 'Premium minibar', 'Priority service', 'Upper floor view', 'Free Wi-Fi'],
  },
]

const featureIcons: Record<string, React.ElementType> = {
  'Free Wi-Fi': WifiHigh,
  'Air conditioning': Snowflake,
  'Flat-screen TV': Television,
  'Multiple TVs': Television,
}

export default function RoomsPage() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <div className="bg-sand-50 min-h-[100dvh]">
      {/* Page header */}
      <div className="bg-ink-900 pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 80, damping: 20 }}
          >
            <p className="text-ocean-400 text-xs font-semibold tracking-[0.3em] uppercase mb-4">Rewaya Majestic</p>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white tracking-tight leading-tight mb-4">
              Rooms &amp; Suites
            </h1>
            <p className="text-white/60 text-lg max-w-xl">
              Four room categories, all with Red Sea access, 24-hour room service, and direct beach entry. Choose what fits your stay.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Rooms list */}
      <div ref={ref} className="max-w-7xl mx-auto px-6 py-20 space-y-12">
        {rooms.map((room, i) => (
          <motion.div
            key={room.name}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden bg-white shadow-ink ${i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.1, type: 'spring', stiffness: 80, damping: 20 }}
          >
            {/* Image */}
            <div className="relative h-72 lg:h-auto min-h-[320px] overflow-hidden">
              <Image
                src={room.image}
                alt={room.name}
                fill
                className="object-cover"
                unoptimized
              />
              {room.tag && (
                <span className={`absolute top-5 left-5 text-xs font-semibold px-3 py-1.5 rounded-full text-white ${room.tagColor}`}>
                  {room.tag}
                </span>
              )}
            </div>

            {/* Content */}
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <p className="text-ocean-600 text-xs font-semibold tracking-[0.25em] uppercase mb-2">{room.subtitle}</p>
              <h2 className="font-display text-3xl font-bold text-ink-900 mb-4">{room.name}</h2>
              <p className="text-ink-600 leading-relaxed mb-6">{room.description}</p>

              {/* Stats */}
              <div className="flex gap-6 mb-6 pb-6 border-b border-sand-200">
                <div className="flex items-center gap-2 text-sm text-ink-600">
                  <Ruler size={16} className="text-ocean-500" />
                  {room.size}
                </div>
                <div className="flex items-center gap-2 text-sm text-ink-600">
                  <Users size={16} className="text-ocean-500" />
                  {room.guests}
                </div>
                <div className="flex items-center gap-2 text-sm text-ink-600">
                  <Bed size={16} className="text-ocean-500" />
                  {room.beds}
                </div>
              </div>

              {/* Features */}
              <div className="grid grid-cols-2 gap-2 mb-8">
                {room.features.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm text-ink-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-ocean-500 shrink-0" />
                    {f}
                  </div>
                ))}
              </div>

              <Link
                href="/majestic/book"
                className="inline-flex items-center gap-2 px-6 py-3 bg-ocean-600 hover:bg-ocean-700 text-white font-semibold rounded-xl text-sm tracking-wide transition-all duration-200 shadow-ocean active:scale-[0.98] w-fit group"
              >
                Book this room
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
