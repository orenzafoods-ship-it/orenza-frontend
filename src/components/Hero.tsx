import type { Banner, Settings } from '@/lib/api'
import { PackFrame } from './PackFrame'
import { Slider } from './Slider'
import { Cta } from './WhatsAppCta'

export function HeroSlider({ slides, settings: s }: { slides: Banner[]; settings: Settings }) {
  return (
    <Slider auto={s.sliderAuto === 'true'} seconds={Number(s.sliderSeconds) || 1}>
      {slides.map((b, i) => {
        const Title = i === 0 ? 'h1' : 'h2'
        return (
          <div key={b.id} className="wrap hero-grid">
            <div className="hero-text">
              <Title className="slide-title">{b.title}</Title>
              {b.body && <p className="lead">{b.body}</p>}
              <div className="actions">
                <Cta />
                {b.ctaLabel && b.ctaHref && <Cta className="text-link" href={b.ctaHref} label={b.ctaLabel} />}
              </div>
            </div>
            {b.image && <PackFrame showcase image={b.image} alt={b.imageAlt} loading={i === 0 ? 'priority' : 'lazy'} sizes="(max-width: 1023px) 92vw, 52vw" />}
          </div>
        )
      })}
    </Slider>
  )
}
