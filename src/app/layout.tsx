import type { Metadata, Viewport } from 'next'
import { Albert_Sans, Young_Serif } from 'next/font/google'
import Image from 'next/image'
import Link from 'next/link'
import { MobileMenu, NavLink } from '@/components/Nav'
import { Waking } from '@/components/Waking'
import { Cta, WhatsAppIcon } from '@/components/WhatsAppCta'
import { getSettings, isReady, waDigits, whatsappHref } from '@/lib/api'
import './globals.css'

const serif = Young_Serif({ weight: '400', subsets: ['latin'], variable: '--serif' })
const sans = Albert_Sans({ subsets: ['latin'], variable: '--sans' })

export const dynamic = 'force-dynamic'
export const viewport: Viewport = { themeColor: '#0D0D0F', colorScheme: 'dark', viewportFit: 'cover' }
export async function generateMetadata(): Promise<Metadata> {
  if (!(await isReady())) return {}
  const s = await getSettings()
  return {
    metadataBase: new URL('https://orenzafoods.com'),
    title: { default: s.seoTitle, template: `%s | ${s.brandName}` },
    description: s.seoDescription,
    openGraph: { siteName: s.brandName, type: 'website' },
  }
}

export default async function Layout({ children }: { children: React.ReactNode }) {
  if (!(await isReady())) {
    const number = waDigits(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '')
    return (
      <html lang="en" className={`${serif.variable} ${sans.variable}`}><body>
        <Waking>{number && <a className="button" href={`https://wa.me/${number}?text=${encodeURIComponent('Hello Orenza, I would like to make an enquiry.')}`} target="_blank" rel="noopener noreferrer">Enquire on WhatsApp</a>}</Waking>
      </body></html>
    )
  }
  const s = await getSettings()
  const nav = [['/', s.navHome], ['/products', s.navProducts], ['/about', s.navAbout], ['/contact', s.navContact]]
  const links = nav.map(([href, label]) => <NavLink key={href} href={href}>{label}</NavLink>)
  const logo = (
    <Link href="/" className="logo">
      {s.logo ? <Image src={s.logo} alt={s.brandName} width={134} height={40} loading="eager" /> : s.brandName}
    </Link>
  )
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header><div className="wrap">{logo}<nav className="desktop-nav" aria-label="Main">{links}</nav><MobileMenu>{links}<Cta /></MobileMenu></div></header>
        <main id="main">{children}</main>
        <footer>
          <div className="wrap">
            <div>{logo}<p>{s.footerText}</p></div>
            <nav aria-label="Footer">{links}</nav>
            <address>
              {s.whatsapp && <a href={whatsappHref(s)} target="_blank" rel="noopener noreferrer" className="with-icon"><WhatsAppIcon />{s.contactWhatsappLabel} {s.whatsapp}</a>}
              {s.phone && <a href={`tel:${s.phone.replace(/[^\d+]/g, '')}`}>{s.phone}</a>}
              {s.email && <a href={`mailto:${s.email}`}>{s.email}</a>}
              <span>{s.companyLine}</span>
            </address>
          </div>
        </footer>
        <Cta className="float" iconOnly />
      </body>
    </html>
  )
}
