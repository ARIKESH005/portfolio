import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Skills } from '@/components/skills'
import { Projects } from '@/components/projects'
import { Experience } from '@/components/experience'
import { Competitive } from '@/components/competitive'
import { BeyondCode } from '@/components/beyond-code'
import { Education } from '@/components/education'
import { Contact } from '@/components/contact'

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <main className="mx-auto max-w-6xl px-4 md:px-8">
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Competitive />
        <BeyondCode />
        <Education />
        <Contact />
      </main>
    </div>
  )
}
