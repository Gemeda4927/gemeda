import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-32 sm:px-8">
      <h1 className="font-display text-4xl font-semibold">This page doesn&rsquo;t exist</h1>
      <Link href="/" className="btn btn-primary mt-8">
        Go to the home page
      </Link>
    </div>
  )
}
