import type { Metadata } from 'next'
import GalleryPageContent from '@/components/sections/GalleryPageContent'

export const metadata: Metadata = {
  title: 'Photo Gallery — Rewaya Majestic',
  description: 'Photos of Rewaya Majestic Resort: pools, beach, rooms, restaurants, and entertainment.',
}

export default function Gallery() {
  return <GalleryPageContent />
}
