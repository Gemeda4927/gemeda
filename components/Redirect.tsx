'use client'

import { useEffect } from 'react'
import Link from 'next/link'

export default function Redirect({ to }: { to: string }) {
  useEffect(() => {
    window.location.replace(to)
  }, [to])
  return (
    <div className="container notice">
      <Link href={to} className="btn btn-primary">
        Continue to the page
      </Link>
    </div>
  )
}
