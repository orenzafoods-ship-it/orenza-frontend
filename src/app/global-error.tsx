'use client'
import './globals.css'

export default function GlobalError() {
  return (
    <html lang="en"><body><section className="page-head"><div className="wrap">
      <h1>This page did not load</h1>
      <p className="lead">Please try again in a minute.</p>
      <button className="button" onClick={() => location.reload()}>Try again</button>
    </div></section></body></html>
  )
}
