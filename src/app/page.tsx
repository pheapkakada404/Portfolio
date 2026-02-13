import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { About } from '@/components/About'
import { TechStack } from '@/components/TechStack'
import { Experience } from '@/components/Experience'
import { Education } from '@/components/Education'
import { Projects } from '@/components/Projects'
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-blue-500/30 selection:text-blue-200">
      <Header />
      <div>
        <Hero />
        <About />
        <TechStack />
        <Experience />
        <Education />
        <Projects />
        <Contact />
      </div>
      <Footer />
    </div>
  )
}
