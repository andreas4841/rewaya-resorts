import type { Metadata } from 'next'
import BookPageContent from '@/components/sections/BookPageContent'

export const metadata: Metadata = {
  title: 'Book a Room — Rewaya Majestic',
  description: 'Reserve your stay at Rewaya Majestic Resort, Hurghada. Direct booking, best rates guaranteed.',
}

export default function Book() {
  return <BookPageContent />
}
