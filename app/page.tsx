import Hero from '@/components/Hero'
import Shipping from '@/components/Shipping'
import Projects from '@/components/Projects'
import About from '@/components/About'
import Skills from '@/components/Skills'
import Certificates from '@/components/CertificateList'
import Contact from '@/components/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <Shipping />
      <Projects />
      <About />
      <Skills />
      <Certificates />
      <Contact />
    </>
  )
}
