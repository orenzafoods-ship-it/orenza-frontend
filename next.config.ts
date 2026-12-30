import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import type { NextConfig } from 'next'

const api = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, '')
if (!api) throw new Error('Set NEXT_PUBLIC_API_URL. See frontend/.env.example')

// On this computer the packages are installed one folder up; on a host this folder stands alone.
const root = resolve(existsSync('../node_modules/next') ? '..' : '.')

const config: NextConfig = {
  turbopack: { root },
  outputFileTracingRoot: root,
  poweredByHeader: false,
  images: {
    remotePatterns: [new URL(`${api}/uploads/**`), { protocol: 'https', hostname: 'res.cloudinary.com' }],
    // Next refuses to resize images from this computer unless told; only needed with a local backend.
    dangerouslyAllowLocalIP: new URL(api).hostname === 'localhost',
  },
  // A sleeping Render backend takes about a minute to send an image; the default limit is 7 seconds.
  experimental: { imgOptTimeoutInSeconds: 60 },
}
export default config
