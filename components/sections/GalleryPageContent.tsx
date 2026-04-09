'use client'

import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState } from 'react'
import Image from 'next/image'
import { X, ArrowLeft, ArrowRight } from '@phosphor-icons/react'

type Category = 'All' | 'Beach' | 'Pool' | 'Rooms' | 'Restaurant' | 'Entertainment'

const allImages = [
  { src: 'https://www.rewaya-resorts.com/images/gallery/swim1.webp', label: 'Swimming Pool', category: 'Pool' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/swim2.webp', label: 'Pool Area', category: 'Pool' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/swim3.webp', label: 'Pool Deck', category: 'Pool' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/swim4.webp', label: 'Aqua Park', category: 'Pool' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/RV1.webp', label: 'Room View', category: 'Rooms' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/RV2.webp', label: 'Room Interior', category: 'Rooms' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/RV3.webp', label: 'Room View', category: 'Rooms' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/RV5.webp', label: 'Room Detail', category: 'Rooms' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/ROOM1.webp', label: 'Luxury Room', category: 'Rooms' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/ROOM2.webp', label: 'Luxury Room', category: 'Rooms' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/ROOM3.webp', label: 'Luxury Room', category: 'Rooms' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/BEACH.webp', label: 'Private Beach', category: 'Beach' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/BEACH2.webp', label: 'Beach Area', category: 'Beach' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/CHINA.webp', label: 'Red Dragon Restaurant', category: 'Restaurant' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/r1.webp', label: 'Dining', category: 'Restaurant' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/r2.webp', label: 'Restaurant', category: 'Restaurant' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/r3.webp', label: 'Restaurant', category: 'Restaurant' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/r4.webp', label: 'Restaurant', category: 'Restaurant' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/r5.webp', label: 'Dining Area', category: 'Restaurant' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/r6.webp', label: 'Restaurant', category: 'Restaurant' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/r7.webp', label: 'Restaurant', category: 'Restaurant' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/r8.webp', label: 'Restaurant', category: 'Restaurant' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/17.webp', label: 'Cocktail Bar', category: 'Entertainment' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/18.webp', label: 'Cocktail Bar', category: 'Entertainment' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/19.webp', label: 'Cocktail Bar', category: 'Entertainment' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/5.webp', label: 'Breakfast', category: 'Restaurant' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/20.webp', label: 'Breakfast Spread', category: 'Restaurant' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/e1.webp', label: 'Entertainment', category: 'Entertainment' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/e2.webp', label: 'Entertainment', category: 'Entertainment' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/e3.webp', label: 'Entertainment', category: 'Entertainment' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/e4.webp', label: 'Entertainment', category: 'Entertainment' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/e5.webp', label: 'Entertainment', category: 'Entertainment' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/e6.webp', label: 'Entertainment', category: 'Entertainment' },
  { src: 'https://www.rewaya-resorts.com/images/gallery/g1.webp', label: 'Fitness Center', category: 'Entertainment' },
]

const categories: Category[] = ['All', 'Beach', 'Pool', 'Rooms', 'Restaurant', 'Entertainment']

export default function GalleryPageContent() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [activeCategory, setActiveCategory] = useState<Category>('All')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const filtered = activeCategory === 'All' ? allImages : allImages.filter((i) => i.category === activeCategory)

  const prev = () => setLightboxIndex((i) => (i !== null ? (i - 1 + filtered.length) % filtered.length : 0))
  const next = () => setLightboxIndex((i) => (i !== null ? (i + 1) % filtered.length : 0))

  return (
    <div className="bg-sand-50 min-h-[100dvh]">
      {/* Header */}
      <div className="bg-ink-900 pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 80, damping: 20 }}>
            <p className="text-ocean-400 text-xs font-semibold tracking-[0.3em] uppercase mb-4">Rewaya Majestic</p>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white tracking-tight mb-4">Gallery</h1>
            <p className="text-white/60 text-lg max-w-xl">{allImages.length} photos of the resort, from the beach to the restaurants.</p>
          </motion.div>
        </div>
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-6 py-16">
        {/* Filter tabs */}
        <motion.div
          className="flex flex-wrap gap-2 mb-10"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-ocean-600 text-white shadow-ocean'
                  : 'bg-white text-ink-600 border border-sand-200 hover:border-ocean-300 hover:text-ocean-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Masonry-style grid */}
        <motion.div
          className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((img, i) => (
              <motion.div
                key={img.src}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.02, type: 'spring', stiffness: 120, damping: 20 }}
                className="relative overflow-hidden rounded-xl cursor-pointer group break-inside-avoid mb-3"
                onClick={() => setLightboxIndex(i)}
              >
                <div className="relative w-full" style={{ paddingBottom: i % 3 === 0 ? '100%' : '75%' }}>
                  <Image
                    src={img.src}
                    alt={img.label}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-ink-900/0 group-hover:bg-ink-900/30 transition-colors duration-300 flex items-end p-3">
                    <span className="text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {img.label}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            className="fixed inset-0 z-50 bg-ink-900/95 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
          >
            <button
              className="absolute top-6 right-6 w-10 h-10 glass rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              onClick={() => setLightboxIndex(null)}
            >
              <X size={20} />
            </button>
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 glass rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
              onClick={(e) => { e.stopPropagation(); prev() }}
            >
              <ArrowLeft size={20} />
            </button>
            <motion.div
              key={lightboxIndex}
              className="relative max-w-4xl w-full max-h-[80vh] rounded-2xl overflow-hidden"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={filtered[lightboxIndex].src}
                alt={filtered[lightboxIndex].label}
                width={1200}
                height={800}
                className="w-full h-auto object-contain max-h-[80vh]"
                unoptimized
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 glass text-white text-sm font-medium">
                {filtered[lightboxIndex].label} — {lightboxIndex + 1} / {filtered.length}
              </div>
            </motion.div>
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 glass rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
              onClick={(e) => { e.stopPropagation(); next() }}
            >
              <ArrowRight size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
