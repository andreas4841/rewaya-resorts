import type { Metadata } from 'next'
import MajesticHero from '@/components/sections/MajesticHero'
import MajesticAbout from '@/components/sections/MajesticAbout'
import MajesticRoomPreview from '@/components/sections/MajesticRoomPreview'
import MajesticDining from '@/components/sections/MajesticDining'
import MajesticAmenities from '@/components/sections/MajesticAmenities'
import MajesticGalleryStrip from '@/components/sections/MajesticGalleryStrip'
import MajesticBookCTA from '@/components/sections/MajesticBookCTA'

export const metadata: Metadata = {
  title: 'Rewaya Majestic Resort — Hurghada, Red Sea',
  description:
    '751 rooms, 7 restaurants, private beach, spa, and aqua park. Rewaya Majestic Resort sits on 45,000m2 of Red Sea coastline, 20km north of Hurghada.',
}

export default function MajesticPage() {
  return (
    <>
      <MajesticHero />
      <MajesticAbout />
      <MajesticRoomPreview />
      <MajesticDining />
      <MajesticAmenities />
      <MajesticGalleryStrip />
      <MajesticBookCTA />
    </>
  )
}
