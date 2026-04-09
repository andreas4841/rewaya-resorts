import type { Metadata } from 'next'
import { Outfit } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/sections/Navbar'
import Footer from '@/components/sections/Footer'

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-outfit',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Rewaya Resorts — Red Sea Collection',
    template: '%s | Rewaya Resorts',
  },
  description:
    'Three distinct resort experiences on the Red Sea. Rewaya Majestic, Rewaya Inn, and Rewaya Luxury — each crafted for a different kind of traveler.',
  keywords: ['Rewaya Resorts', 'Hurghada resort', 'Red Sea hotel', 'Egypt luxury resort', 'Rewaya Majestic'],
  openGraph: {
    title: 'Rewaya Resorts — Red Sea Collection',
    description: 'Three distinct resort experiences on the Red Sea.',
    url: 'https://www.rewaya-resorts.com',
    siteName: 'Rewaya Resorts',
    locale: 'en_US',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={outfit.variable}>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
