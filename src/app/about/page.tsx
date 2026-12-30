import type { Metadata } from 'next'
import { EnquiryBand } from '@/components/EnquiryBand'
import { PackFrame } from '@/components/PackFrame'
import { getBanner, getSettings, lines } from '@/lib/api'

export const generateMetadata = async (): Promise<Metadata> => {
  const [s, b] = await Promise.all([getSettings(), getBanner('about')])
  return { title: s.navAbout, description: b?.body, alternates: { canonical: '/about' } }
}

export default async function About() {
  const [s, b] = await Promise.all([getSettings(), getBanner('about')])
  return (
    <>
      <section className="page-head"><div className="wrap hero-grid">
        <div className="hero-text"><h1>{b?.title ?? s.navAbout}</h1>{b?.body && <p className="lead">{b.body}</p>}</div>
        {b?.image && <PackFrame image={b.image} alt={b.imageAlt} loading="eager" sizes="(max-width: 1023px) 92vw, 52vw" />}
      </div></section>
      <section className="wrap split">
        <h2>{s.storyTitle}</h2>
        <div className="prose">{lines(s.storyBody).map((t, i) => <p key={i}>{t}</p>)}</div>
      </section>
      <section className="quality"><div className="wrap split">
        <h2>{s.qualityTitle}</h2>
        <dl>
          {[1, 2, 3].filter((n) => s[`quality${n}Title`]).map((n) => (
            <div key={n}><dt>{s[`quality${n}Title`]}</dt><dd>{s[`quality${n}Body`]}</dd></div>
          ))}
        </dl>
      </div></section>
      <EnquiryBand placement="export" />
    </>
  )
}
