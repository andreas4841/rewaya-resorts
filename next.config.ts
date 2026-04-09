import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.rewaya-resorts.com',
        pathname: '/images/**',
      },
    ],
  },
}

export default nextConfig
