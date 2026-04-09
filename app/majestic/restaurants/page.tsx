import type { Metadata } from 'next'
import RestaurantsPageContent from '@/components/sections/RestaurantsPageContent'

export const metadata: Metadata = {
  title: 'Restaurants & Dining — Rewaya Majestic',
  description: 'Seven restaurants at Rewaya Majestic: international buffet, Mexican, Lebanese, Italian, Chinese, seafood, and Indian.',
}

export default function Restaurants() {
  return <RestaurantsPageContent />
}
