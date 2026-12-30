import { cache } from 'react'

export type Banner = {
  id: number; placement: string; title: string; body: string; image: string; imageAlt: string; ctaLabel: string; ctaHref: string
}
export type Product = {
  id: number; name: string; category: string; summary: string; packSize: string; specs: string; prepNotes: string
  image: string; imageAlt: string; featured: boolean
}
export type Settings = Record<string, string>

// ponytail: every request reads the CMS so edits show at once; add caching if traffic ever makes that slow.
async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${process.env.API_URL ?? 'http://localhost:4000'}/api/${path}`, { cache: 'no-store' })
  if (!res.ok) throw new Error(`CMS returned ${res.status} for ${path}`)
  return res.json()
}
/** Digits for wa.me. A bare 10-digit Indian mobile gets its 91, or the link would reach another country. */
const waDigits = (n: string) => n.replace(/\D/g, '').replace(/^0*([6-9]\d{9})$/, '91$1')

/** The WhatsApp number saved in the admin wins; otherwise NEXT_PUBLIC_WHATSAPP_NUMBER is used. */
export const getSettings = cache(async (): Promise<Settings> => {
  const s = await get<Settings>('settings')
  const digits = waDigits(s.whatsapp) || waDigits(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '')
  return { ...s, whatsapp: digits && `+${digits}`.replace(/^\+91(\d{5})(\d{5})$/, '+91 $1 $2') }
})
// A replaced image has no description of its own, so the name or heading stands in.
export const getProducts = cache(async () => (await get<Product[]>('products')).map((p) => ({ ...p, imageAlt: p.imageAlt || p.name })))
const getBanners = cache(async () => (await get<Banner[]>('banners')).map((b) => ({ ...b, imageAlt: b.imageAlt || b.title })))
export const getSlides = async () => (await getBanners()).filter((b) => b.placement === 'home')
/** Outside the Home slider, the first published banner in a placement is the one shown. */
export const getBanner = async (placement: string) => (await getBanners()).find((b) => b.placement === placement)

export const lines = (text: string) => text.split('\n').map((l) => l.trim()).filter(Boolean)
export const slug = (p: Product) => `${p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${p.id}`

/** WhatsApp deep link with a prefilled message. Falls back to the contact page until a number is set. */
export function whatsappHref(s: Settings, product?: Product) {
  const number = s.whatsapp.replace(/\D/g, '')
  if (!number) return '/contact'
  const name = product && [product.name, product.packSize && `(${product.packSize})`].filter(Boolean).join(' ')
  const message = name ? s.whatsappProductMessage.replaceAll('{product}', name) : s.whatsappMessage
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}
