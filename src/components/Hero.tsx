import type { Banner, Settings } from '@/lib/api'
import { PackFrame } from './PackFrame'
import { Slider } from './Slider'
import { Cta } from './WhatsAppCta'

export function HeroSlider({ slides, settings: s }: { slides: Banner[]; settings: Settings }) {
  return (
    <Slider auto={s.sliderAuto === 'true'} seconds={Number(s.sliderSeconds) || 1}>
      {slides.map((b, i) => {
        const Title = i === 0 ? 'h1' : 'h2'
        // Slides added in the admin are pictures only, so they borrow the standard wording.
        const [title, body] = b.title ? [b.title, b.body] : [s.heroTitle, s.heroBody]
        return (
          <div key={b.id} className="wrap hero-grid">
            <div className="hero-text">
              <Title className="slide-title">{title}</Title>
              {body && <p className="lead">{body}</p>}
              <div className="actions">
                <Cta />
                {b.ctaLabel && b.ctaHref && <Cta className="text-link" href={b.ctaHref} label={b.ctaLabel} />}
              </div>
            </div>
            {b.image && <PackFrame showcase image={b.image} mobileImage={b.mobileImage} alt={b.imageAlt || title} loading={i === 0 ? 'priority' : 'eager'} sizes="(max-width: 1023px) 92vw, 52vw" />}
          </div>
        )
      })}
    </Slider>
  )
}
