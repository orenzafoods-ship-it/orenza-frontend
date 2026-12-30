import type { NextConfig } from 'next'

const config: NextConfig = {
  poweredByHeader: false,
  images: { remotePatterns: [{ protocol: 'https', hostname: 'res.cloudinary.com' }] },
  // Locally stored CMS images are served through this site, so no second public host is needed.
  rewrites: async () => [{ source: '/uploads/:path*', destination: `${process.env.API_URL ?? 'http://localhost:4000'}/uploads/:path*` }],
}
export default config
