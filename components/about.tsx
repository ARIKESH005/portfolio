import { Reveal, SectionLabel } from './reveal'

export function About() {
  return (
    <section id="about" className="px-6 py-20 md:px-10 md:py-28">
      <SectionLabel index="01" title="About" />
      <div className="grid gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-7">
          <p className="font-display text-2xl font-medium leading-[1.35] tracking-tight text-foreground md:text-4xl md:leading-[1.3]">
            Final-year Electronics &amp; Communication Engineering student passionate about
            software and backend development — Java, DSA, databases, REST APIs and Machine
            Learning.
          </p>
        </Reveal>
        <div className="space-y-6 md:col-span-5 md:pt-2">
          <Reveal delay={0.1}>
            <p className="leading-relaxed text-muted-foreground">
              I enjoy building practical applications and continuously improving my technical
              skills. My focus is on writing clean, structured backend systems and solving
              problems methodically.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="leading-relaxed text-muted-foreground">
              Beyond technology, I&apos;m an active athlete — competing in 400-meter athletics,
              Kho-Kho and basketball. Sport has built my discipline, teamwork, endurance and
              competitive mindset.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <a
              href="mailto:kovaiarikesh@gmail.com"
              className="inline-flex items-center gap-2 border-b border-foreground pb-1 font-display text-sm font-semibold text-foreground transition-opacity hover:opacity-60"
            >
              kovaiarikesh@gmail.com
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
