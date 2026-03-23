import Navbar from '@/components/Navbar/Navbar'
import Hero from '@/components/Hero/Hero'
import Metrics from '@/components/Metrics/Metrics'
import Experience from '@/components/Experience/Experience'
import Projects from '@/components/Projects/Projects'
import Skills from '@/components/Skills/Skills'
import Contact from '@/components/Contact/Contact'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Metrics />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
    </main>
  )
}
