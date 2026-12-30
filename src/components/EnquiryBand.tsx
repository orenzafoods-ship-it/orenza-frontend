import { getBanner } from '@/lib/api'
import { PackFrame } from './PackFrame'
import { Cta } from './WhatsAppCta'

export async function EnquiryBand({ placement }: { placement: string }) {
  const b = await getBanner(placement)
  if (!b) return null
  return (
    <section className="enquiry">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <h2>{b.title}</h2>
          <p>{b.body}</p>
          {b.ctaLabel && b.ctaHref && <Cta className="button" href={b.ctaHref} label={b.ctaLabel} />}
        </div>
        {b.image && <PackFrame showcase image={b.image} alt={b.imageAlt} sizes="(max-width: 1023px) 92vw, 46vw" />}
      </div>
    </section>
  )
}
