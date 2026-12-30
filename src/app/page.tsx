import Image from 'next/image'
import { EnquiryBand } from '@/components/EnquiryBand'
import { HeroSlider } from '@/components/Hero'
import { ProductTile } from '@/components/ProductCard'
import { Cta } from '@/components/WhatsAppCta'
import { getBanner, getProducts, getSettings, getSlides } from '@/lib/api'

export default async function Home() {
  const [s, slides, story, products] = await Promise.all([getSettings(), getSlides(), getBanner('story'), getProducts()])
  const featured = products.filter((p) => p.featured)
  return (
    <>
      {slides.length > 0 && <HeroSlider slides={slides} settings={s} />}
      {story && (
        <section className="story"><div className="wrap">
          {story.image && <div className="photo"><Image src={story.image} alt={story.imageAlt} fill sizes="(max-width: 860px) 92vw, 44vw" /></div>}
          <div className="story-text">
            <h2>{story.title}</h2>
            <p className="lead">{story.body}</p>
            {story.ctaLabel && story.ctaHref && <Cta className="text-link" href={story.ctaHref} label={story.ctaLabel} />}
          </div>
        </div></section>
      )}
      {featured.length > 0 && (
        <section className="range wrap">
          <div className="range-head"><h2>{s.rangeTitle}</h2><p>{s.rangeBody}</p></div>
          <ul className="tiles">
            {featured.map((p) => <ProductTile key={p.id} product={p} settings={s} />)}
          </ul>
        </section>
      )}
      <EnquiryBand placement="enquiry" />
    </>
  )
}
