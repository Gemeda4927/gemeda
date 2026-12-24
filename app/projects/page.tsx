import type { Metadata } from 'next'
import Shipping from '@/components/Shipping'
import Projects from '@/components/Projects'

export const metadata: Metadata = { title: 'Projects' }

export default function Page() {
  return (
    <>
      <Shipping />
      <Projects />
    </>
  )
}
