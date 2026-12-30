'use client'
import { useEffect } from 'react'

/** Shown while the backend starts. Tries again by itself. */
export function Waking({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const timer = setTimeout(() => location.reload(), 4000)
    return () => clearTimeout(timer)
  }, [])
  return (
    <main className="page-head"><title>Orenza</title><meta name="robots" content="noindex" /><div className="wrap">
      <h1>One moment</h1>
      <p className="lead" role="status">The site is starting up. This page will open by itself in under a minute.</p>
      {children}
    </div></main>
  )
}
