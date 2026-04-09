'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Image from 'next/image'
import { Phone, EnvelopeSimple, MapPin, CheckCircle, WarningCircle } from '@phosphor-icons/react'

const roomTypes = ['Standard Room (Sea View)', 'Bungalow', 'Family Room', 'Junior Suite']
const countries = [
  'Egypt', 'Saudi Arabia', 'United Arab Emirates', 'United Kingdom', 'United States',
  'Germany', 'France', 'Russia', 'Italy', 'Jordan', 'Kuwait', 'Qatar', 'Bahrain',
  'Lebanon', 'Morocco', 'Tunisia', 'Other',
]

type FormState = 'idle' | 'loading' | 'success' | 'error'

export default function BookPageContent() {
  const [formState, setFormState] = useState<FormState>('idle')
  const [form, setForm] = useState({
    name: '', email: '', phone: '', country: '', checkin: '', checkout: '',
    adults: '2', children: '0', roomType: '', comments: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormState('loading')
    // Simulate form submission
    await new Promise((r) => setTimeout(r, 1500))
    setFormState('success')
  }

  return (
    <div className="bg-sand-50 min-h-[100dvh]">
      {/* Header */}
      <div className="relative bg-ink-900 pt-32 pb-24 px-6 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://www.rewaya-resorts.com/images/gallery/BEACH2.webp"
            alt="Rewaya Majestic beach"
            fill className="object-cover opacity-20"
            unoptimized
          />
        </div>
        <div className="relative max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 80, damping: 20 }}>
            <p className="text-ocean-400 text-xs font-semibold tracking-[0.3em] uppercase mb-4">Rewaya Majestic</p>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white tracking-tight mb-4">Book Your Stay</h1>
            <p className="text-white/60 text-lg max-w-xl">
              Book directly for the best rates. Our team will confirm your reservation within 24 hours.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Form */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.1 }}
          >
            {formState === 'success' ? (
              <div className="flex flex-col items-center justify-center text-center py-20 bg-white rounded-3xl border border-sand-200 shadow-sm">
                <CheckCircle size={56} weight="fill" className="text-ocean-500 mb-5" />
                <h2 className="font-display text-2xl font-bold text-ink-900 mb-3">Reservation Request Sent</h2>
                <p className="text-ink-500 max-w-sm leading-relaxed">
                  Thank you, {form.name.split(' ')[0]}. Our team will review your request and contact you within 24 hours to confirm your stay.
                </p>
                <button
                  onClick={() => setFormState('idle')}
                  className="mt-8 px-6 py-3 bg-ocean-600 hover:bg-ocean-700 text-white font-semibold rounded-xl text-sm transition-colors"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-sand-200 shadow-sm p-8 space-y-6">
                <h2 className="font-display text-2xl font-bold text-ink-900 mb-2">Reservation Details</h2>
                <p className="text-ink-500 text-sm">All fields marked with an asterisk are required.</p>

                {/* Personal info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-ink-700 mb-2 tracking-wide">Full Name *</label>
                    <input
                      name="name" required value={form.name} onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-xl border border-sand-200 bg-sand-50 text-ink-900 text-sm focus:outline-none focus:ring-2 focus:ring-ocean-500 focus:border-transparent placeholder:text-ink-400 transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-700 mb-2 tracking-wide">Email Address *</label>
                    <input
                      type="email" name="email" required value={form.email} onChange={handleChange}
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-xl border border-sand-200 bg-sand-50 text-ink-900 text-sm focus:outline-none focus:ring-2 focus:ring-ocean-500 focus:border-transparent placeholder:text-ink-400 transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-700 mb-2 tracking-wide">Phone Number *</label>
                    <input
                      type="tel" name="phone" required value={form.phone} onChange={handleChange}
                      placeholder="+1 234 567 8900"
                      className="w-full px-4 py-3 rounded-xl border border-sand-200 bg-sand-50 text-ink-900 text-sm focus:outline-none focus:ring-2 focus:ring-ocean-500 focus:border-transparent placeholder:text-ink-400 transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-700 mb-2 tracking-wide">Country *</label>
                    <select
                      name="country" required value={form.country} onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-sand-200 bg-sand-50 text-ink-900 text-sm focus:outline-none focus:ring-2 focus:ring-ocean-500 focus:border-transparent transition"
                    >
                      <option value="">Select your country</option>
                      {countries.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>

                {/* Dates */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-ink-700 mb-2 tracking-wide">Check-in Date *</label>
                    <input
                      type="date" name="checkin" required value={form.checkin} onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-sand-200 bg-sand-50 text-ink-900 text-sm focus:outline-none focus:ring-2 focus:ring-ocean-500 focus:border-transparent transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-700 mb-2 tracking-wide">Check-out Date *</label>
                    <input
                      type="date" name="checkout" required value={form.checkout} onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-sand-200 bg-sand-50 text-ink-900 text-sm focus:outline-none focus:ring-2 focus:ring-ocean-500 focus:border-transparent transition"
                    />
                  </div>
                </div>

                {/* Guests and room */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-ink-700 mb-2 tracking-wide">Adults *</label>
                    <select
                      name="adults" value={form.adults} onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-sand-200 bg-sand-50 text-ink-900 text-sm focus:outline-none focus:ring-2 focus:ring-ocean-500 transition"
                    >
                      {[1,2,3,4,5,6].map((n) => <option key={n} value={n}>{n} adult{n > 1 ? 's' : ''}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-700 mb-2 tracking-wide">Children</label>
                    <select
                      name="children" value={form.children} onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-sand-200 bg-sand-50 text-ink-900 text-sm focus:outline-none focus:ring-2 focus:ring-ocean-500 transition"
                    >
                      {[0,1,2,3,4].map((n) => <option key={n} value={n}>{n} {n === 1 ? 'child' : 'children'}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-700 mb-2 tracking-wide">Room Type</label>
                    <select
                      name="roomType" value={form.roomType} onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-sand-200 bg-sand-50 text-ink-900 text-sm focus:outline-none focus:ring-2 focus:ring-ocean-500 transition"
                    >
                      <option value="">Any room</option>
                      {roomTypes.map((r) => <option key={r} value={r}>{r}</option>)}
                    </select>
                  </div>
                </div>

                {/* Comments */}
                <div>
                  <label className="block text-xs font-semibold text-ink-700 mb-2 tracking-wide">Special Requests</label>
                  <textarea
                    name="comments" value={form.comments} onChange={handleChange} rows={4}
                    placeholder="Early check-in, dietary requirements, occasion, anything else..."
                    className="w-full px-4 py-3 rounded-xl border border-sand-200 bg-sand-50 text-ink-900 text-sm focus:outline-none focus:ring-2 focus:ring-ocean-500 focus:border-transparent placeholder:text-ink-400 transition resize-none"
                  />
                </div>

                {formState === 'error' && (
                  <div className="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                    <WarningCircle size={18} weight="fill" className="shrink-0" />
                    Something went wrong. Please try again or call us directly.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={formState === 'loading'}
                  className="w-full py-4 bg-ocean-600 hover:bg-ocean-700 disabled:opacity-60 text-white font-semibold rounded-xl text-sm tracking-wide transition-all duration-200 shadow-ocean active:scale-[0.98]"
                >
                  {formState === 'loading' ? 'Sending reservation...' : 'Send Reservation Request'}
                </button>

                <p className="text-center text-ink-400 text-xs">
                  We respond within 24 hours. For immediate bookings, call us directly.
                </p>
              </form>
            )}
          </motion.div>

          {/* Sidebar */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.25 }}
          >
            {/* Contact card */}
            <div className="bg-white rounded-2xl border border-sand-200 shadow-sm p-6">
              <h3 className="font-display text-base font-bold text-ink-900 mb-4">Prefer to call?</h3>
              <div className="space-y-4">
                <a href="tel:+201220541333" className="flex items-center gap-3 group">
                  <div className="w-9 h-9 rounded-lg bg-ocean-50 flex items-center justify-center shrink-0">
                    <Phone size={16} weight="fill" className="text-ocean-600" />
                  </div>
                  <div>
                    <div className="text-xs text-ink-400">Phone</div>
                    <div className="text-sm font-semibold text-ink-800 group-hover:text-ocean-600 transition-colors">+20 122 054 1333</div>
                  </div>
                </a>
                <a href="mailto:reservation.maj@rewaya-resorts.com" className="flex items-center gap-3 group">
                  <div className="w-9 h-9 rounded-lg bg-ocean-50 flex items-center justify-center shrink-0">
                    <EnvelopeSimple size={16} weight="fill" className="text-ocean-600" />
                  </div>
                  <div>
                    <div className="text-xs text-ink-400">Email</div>
                    <div className="text-sm font-semibold text-ink-800 group-hover:text-ocean-600 transition-colors break-all">reservation.maj@rewaya-resorts.com</div>
                  </div>
                </a>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-ocean-50 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin size={16} weight="fill" className="text-ocean-600" />
                  </div>
                  <div>
                    <div className="text-xs text-ink-400">Location</div>
                    <div className="text-sm text-ink-700 leading-snug">Km12 Ahyaa Road, Hurghada, Egypt</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Policy card */}
            <div className="bg-ocean-50 rounded-2xl border border-ocean-100 p-6">
              <h3 className="font-display text-base font-bold text-ink-900 mb-4">Resort Policies</h3>
              <ul className="space-y-2.5 text-sm text-ink-600">
                {[
                  'Check-in from 14:00',
                  'Check-out by 12:00',
                  'Minimum check-in age: 18',
                  'Payment: Cash, Visa, Mastercard',
                  'No pets allowed',
                  'Early/late check-out on request',
                ].map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-ocean-500 mt-2 shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            {/* Resort photo */}
            <div className="relative h-48 rounded-2xl overflow-hidden">
              <Image
                src="https://www.rewaya-resorts.com/images/gallery/swim3.webp"
                alt="Rewaya Majestic"
                fill className="object-cover"
                unoptimized
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
