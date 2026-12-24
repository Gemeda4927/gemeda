import Hero from '@/components/Hero'
import TechStrip from '@/components/TechStrip'
import Services from '@/components/Services'
import Work from '@/components/Work'
import Process from '@/components/Process'
import About from '@/components/About'
import Certificates from '@/components/Certificates'
import Contact from '@/components/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <TechStrip />
      <Services />
      <Work />
      <Process />
      <About />
      <Certificates />
      <Contact />
    </>
  )
}
