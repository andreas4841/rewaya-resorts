import type { Metadata } from 'next'
import AmenitiesPageContent from '@/components/sections/AmenitiesPageContent'

export const metadata: Metadata = {
  title: 'Amenities & Facilities — Rewaya Majestic',
  description: 'Full amenities at Rewaya Majestic: spa, aqua park, gym, kids club, beach, entertainment and more.',
}

export default function Amenities() {
  return <AmenitiesPageContent />
}
