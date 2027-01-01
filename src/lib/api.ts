import { cache } from 'react'

/** `image` is what to show on desktop: desktopImage, or the mobile one when that is empty. */
export type Banner = {
  id: number; placement: string; title: string; body: string; image: string; desktopImage?: string; mobileImage: string; imageAlt: string; ctaLabel: string; ctaHref: string
}
export type Product = {
  id: number; name: string; category: string; summary: string; packSize: string; specs: string; prepNotes: string
  image: string; imageAlt: string; featured: boolean
}
export type Settings = Record<string, string>

const API = (process.env.NEXT_PUBLIC_API_URL ?? '').replace(/\/+$/, '')

/**
 * Answers are kept and refreshed in the background once they are 30 seconds old, so visitors still get the last good
 * copy while a sleeping Render backend wakes up. The time limit only matters when there is no copy yet.
 */
async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${API}/api/${path}`, { next: { revalidate: 30 }, signal: AbortSignal.timeout(8000) })
  if (!res.ok) throw new Error(`CMS returned ${res.status} for ${path}`)
  return res.json()
}
/** Images stored by the backend come as /uploads/...; Cloudinary ones are already full addresses. */
const imageUrl = (path = '') => (path.startsWith('/uploads/') ? API + path : path)

/** Digits for wa.me. A bare 10-digit Indian mobile gets its 91, or the link would reach another country. */
export const waDigits = (n: string) => n.replace(/\D/g, '').replace(/^0*([6-9]\d{9})$/, '91$1')

/** The WhatsApp number saved in the admin wins; otherwise NEXT_PUBLIC_WHATSAPP_NUMBER is used. */
export const getSettings = cache(async (): Promise<Settings> => {
  const s = await get<Settings>('settings')
  const digits = waDigits(s.whatsapp) || waDigits(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '')
  return { ...s, logo: imageUrl(s.logo), whatsapp: digits && `+${digits}`.replace(/^\+91(\d{5})(\d{5})$/, '+91 $1 $2') }
})
// A replaced image has no description of its own, so the name or heading stands in.
export const getProducts = cache(async () => (await get<Product[]>('products')).map((p) => ({ ...p, image: imageUrl(p.image), imageAlt: p.imageAlt || p.name })))
const getBanners = cache(async () => (await get<Banner[]>('banners')).map((b) => ({ ...b, image: imageUrl((b.desktopImage ?? b.image) || b.mobileImage), mobileImage: imageUrl(b.mobileImage), imageAlt: b.imageAlt || b.title })))
/** False while the backend is starting and there is no saved copy to show. */
export const isReady = () => Promise.all([getSettings(), getProducts(), getBanners()]).then(() => true, () => false)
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
