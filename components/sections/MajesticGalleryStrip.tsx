'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from '@phosphor-icons/react'

const images = [
  { src: 'https://www.rewaya-resorts.com/images/gallery/swim3.webp', label: 'Pool' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/swim4.webp', label: 'Aqua Park' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/RV2.webp', label: 'Room View' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/CHINA.webp', label: 'Restaurant' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/r1.webp', label: 'Dining' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/BEACH2.webp', label: 'Beach' },
]

export default function MajesticGalleryStrip() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ type: 'spring', stiffness: 80, damping: 20 }}
          >
            <p className="text-ocean-600 text-xs font-semibold tracking-[0.3em] uppercase mb-3">Gallery</p>
            <h2 className="font-display text-4xl font-bold text-ink-900 tracking-tight">See the resort.</h2>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.3 }}>
            <Link
              href="/majestic/gallery"
              className="inline-flex items-center gap-2 text-ocean-600 font-semibold text-sm hover:text-ocean-700 transition-colors group"
            >
              Full gallery
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {images.map((img, i) => (
            <motion.div
              key={img.src}
              className={`relative overflow-hidden rounded-2xl group ${i === 0 ? 'md:row-span-2 md:col-span-1' : ''}`}
              style={{ height: i === 0 ? undefined : '200px' }}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.08, type: 'spring', stiffness: 80, damping: 20 }}
            >
              <div className={`relative w-full overflow-hidden ${i === 0 ? 'h-[412px]' : 'h-[200px]'}`}>
                <Image
                  src={img.src}
                  alt={img.label}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-108"
                  unoptimized
                />
                <div className="absolute inset-0 bg-ink-900/0 group-hover:bg-ink-900/20 transition-colors duration-300" />
                <span className="absolute bottom-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full glass text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {img.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
