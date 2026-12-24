import type { NextConfig } from 'next'

// Static export: `npm run build` writes the whole site to `out/`, ready for any web host.
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
}

export default nextConfig
