'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'

export function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} aria-current={usePathname() === href ? 'page' : undefined}>{children}</Link>
}

/** Phone menu. A native modal dialog gives focus trapping, Escape and the backdrop. */
export function MobileMenu({ children }: { children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const path = usePathname()
  useEffect(() => { dialog.current?.close() }, [path])
  return (
    <>
      <button className="icon-button menu-button" aria-label="Open menu" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18" /></svg>
      </button>
      {/* A click on the dialog itself is a click on its backdrop or padding; a click on a link closes it too. */}
      <dialog ref={dialog} className="drawer" aria-label="Menu" onClick={(e) => {
        const t = e.target as Element
        const box = e.currentTarget.getBoundingClientRect()
        if (t.closest('a') || (t === e.currentTarget && e.clientX < box.left)) e.currentTarget.close()
      }}>
        <button className="icon-button" aria-label="Close menu" onClick={() => dialog.current?.close()}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19" /></svg>
        </button>
        <nav aria-label="Mobile">{children}</nav>
      </dialog>
    </>
  )
}
