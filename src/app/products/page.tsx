import type { Metadata } from 'next'
import Link from 'next/link'
import { EnquiryBand } from '@/components/EnquiryBand'
import { ProductCard } from '@/components/ProductCard'
import { getBanner, getProducts, getSettings } from '@/lib/api'

export const generateMetadata = async (): Promise<Metadata> => {
  const [s, b] = await Promise.all([getSettings(), getBanner('products')])
  return { title: s.navProducts, description: b?.body, alternates: { canonical: '/products' } }
}

export default async function Products({ searchParams }: { searchParams: Promise<{ type?: string | string[] }> }) {
  const [{ type }, s, b, products] = await Promise.all([searchParams, getSettings(), getBanner('products'), getProducts()])
  const categories = [...new Set(products.map((p) => p.category))]
  const shown = type ? products.filter((p) => p.category === type) : products
  return (
    <>
      <section className="page-head"><div className="wrap">
        <h1>{b?.title ?? s.navProducts}</h1>
        {b?.body && <p className="lead">{b.body}</p>}
        {categories.length > 1 && (
          <nav className="filter" aria-label="Filter products">
            <Link href="/products" scroll={false} aria-current={type ? undefined : 'true'}>{s.filterAll}</Link>
            {categories.map((c) => (
              <Link key={c} href={{ pathname: '/products', query: { type: c } }} scroll={false} aria-current={type === c ? 'true' : undefined}>{c}</Link>
            ))}
          </nav>
        )}
      </div></section>
      {shown.length ? <ul className="cards wrap">{shown.map((p, i) => <ProductCard key={p.id} product={p} settings={s} first={i === 0} />)}</ul>
        : <p className="wrap empty">{s.productsEmpty}</p>}
      <EnquiryBand placement="enquiry" />
    </>
  )
}
