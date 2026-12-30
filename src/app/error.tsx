'use client'
export default function ErrorPage() {
  return (
    <section className="page-head"><div className="wrap">
      <h1>This page did not load</h1>
      <p className="lead">Please try again in a minute.</p>
      <button className="button" onClick={() => location.reload()}>Try again</button>
    </div></section>
  )
}
