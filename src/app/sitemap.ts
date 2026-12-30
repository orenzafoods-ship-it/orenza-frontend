import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/products', '/about', '/contact'].map((path) => ({ url: `https://orenzafoods.com${path}` }))
}
