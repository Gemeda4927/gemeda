import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="container notice">
      <h1 className="title">This page doesn&rsquo;t exist.</h1>
      <p className="sub">The address may be old or mistyped.</p>
      <div className="actions" style={{ marginTop: '2rem' }}>
        <Link href="/" className="btn btn-primary">
          Go to the home page
        </Link>
      </div>
    </div>
  )
}
