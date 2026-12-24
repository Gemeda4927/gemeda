import type { Metadata } from 'next'
import Skills from '@/components/Skills'
import Certificates from '@/components/CertificateList'

export const metadata: Metadata = { title: 'Skills' }

export default function Page() {
  return (
    <>
      <Skills />
      <Certificates />
    </>
  )
}
