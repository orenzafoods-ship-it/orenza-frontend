import type { Metadata } from 'next'
import { PackFrame } from '@/components/PackFrame'
import { WhatsAppIcon } from '@/components/WhatsAppCta'
import { getBanner, getSettings, whatsappHref } from '@/lib/api'

export const generateMetadata = async (): Promise<Metadata> => {
  const [s, b] = await Promise.all([getSettings(), getBanner('contact')])
  return { title: s.navContact, description: b?.body, alternates: { canonical: '/contact' } }
}

export default async function Contact() {
  const [s, b] = await Promise.all([getSettings(), getBanner('contact')])
  const ways = [
    [s.contactWhatsappLabel, s.whatsapp, whatsappHref(s)],
    [s.contactPhoneLabel, s.phone, `tel:${s.phone.replace(/[^\d+]/g, '')}`],
    [s.contactEmailLabel, s.email, `mailto:${s.email}`],
    [s.contactAddressLabel, s.address, ''],
  ].filter(([, value]) => value)
  return (
    <section className="contact">
      <div className="wrap">
        <div>
          <h1>{b?.title ?? s.navContact}</h1>
          {b?.body && <p className="lead">{b.body}</p>}
          {ways.length === 0 && <p className="empty">{s.contactPending}</p>}
          <dl>{ways.map(([label, value, href]) => (
            <div key={label}><dt>{label}</dt><dd>{href
              ? <a href={href} {...(href.startsWith('https') && { target: '_blank', rel: 'noopener noreferrer', className: 'with-icon' })}>{href.startsWith('https') && <WhatsAppIcon />}{value}</a>
              : value}</dd></div>
          ))}</dl>
        </div>
        {b?.image && <PackFrame image={b.image} alt={b.imageAlt} loading="eager" sizes="(max-width: 860px) 92vw, 46vw" />}
      </div>
    </section>
  )
}
