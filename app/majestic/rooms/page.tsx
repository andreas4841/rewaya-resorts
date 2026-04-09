import type { Metadata } from 'next'
import RoomsPage from '@/components/sections/RoomsPageContent'

export const metadata: Metadata = {
  title: 'Rooms & Suites — Rewaya Majestic',
  description: 'Standard rooms, bungalows, family rooms, and junior suites at Rewaya Majestic Resort, Hurghada.',
}

export default function Rooms() {
  return <RoomsPage />
}
