import Link from 'next/link'
import { lines, slug, type Product, type Settings } from '@/lib/api'
import { PackFrame } from './PackFrame'
import { Cta } from './WhatsAppCta'

/** Compact card for Home. */
export function ProductTile({ product: p, settings: s }: { product: Product; settings: Settings }) {
  return (
    <li className="tile">
      <Link href={`/products#${slug(p)}`}>
        <PackFrame image={p.image} alt={p.imageAlt} sizes="(max-width: 719px) 92vw, 30vw" />
        <div className="tile-text">
          <h3>{p.name}</h3>
          <span>{p.packSize}</span>
          <span className="text-link">{s.viewProductLabel}</span>
        </div>
      </Link>
    </li>
  )
}

/** Full card for Products: pack, specs, prep notes, enquiry. */
export function ProductCard({ product: p, settings: s, first }: { product: Product; settings: Settings; first?: boolean }) {
  const specs = lines(p.specs).map((l) => l.split(/:(.*)/s).map((x) => x.trim()))
  if (p.packSize) specs.unshift([s.packSizeLabel, p.packSize])
  const steps = lines(p.prepNotes)
  return (
    <li className="card" id={slug(p)}>
      <PackFrame image={p.image} alt={p.imageAlt} loading={first ? 'eager' : 'lazy'} sizes="(max-width: 860px) 92vw, 42vw" />
      <div className="card-text">
        <h2>{p.name}</h2>
        <p className="lead">{p.summary}</p>
        <dl>{specs.map(([k, v], i) => <div key={i}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        {steps.length > 0 && <><h3>{s.prepTitle}</h3><ol>{steps.map((t, i) => <li key={i}>{t}</li>)}</ol></>}
        <Cta product={p} />
      </div>
    </li>
  )
}
