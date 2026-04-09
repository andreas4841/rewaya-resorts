import HotelSelector from '@/components/sections/HotelSelector'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Rewaya Resorts — Red Sea Collection',
  description: 'Three distinct resort experiences on Egypt\'s Red Sea. Choose your Rewaya.',
}

export default function HomePage() {
  return <HotelSelector />
}
