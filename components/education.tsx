import { Reveal, SectionLabel } from './reveal'

const CERTS = [
  { org: 'CSG Computer Education', detail: 'C, C++, Java, Python Basics' },
  { org: 'Litz Tech', detail: 'Full Stack — HTML, CSS, JavaScript, MySQL' },
  { org: 'Brainary Spot', detail: 'Data Structures & Algorithms' },
]

const SOFT = [
  'Team Collaboration',
  'Adaptability',
  'Quick Learning',
  'Discipline',
  'Problem Solving',
  'Consistency',
  'Time Management',
  'Competitive Mindset',
]

export function Education() {
  return (
    <section id="education" className="px-6 py-20 md:px-10 md:py-28">
      <SectionLabel index="07" title="Education & Training" />

      <div className="grid gap-6 md:grid-cols-12">
        {/* Degree */}
        <Reveal className="md:col-span-7">
          <div className="rounded-xl border border-border bg-card p-8 md:p-10">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              2023 — 2027
            </p>
            <h3 className="mt-4 font-display text-2xl font-bold leading-tight tracking-tight text-foreground md:text-3xl">
              B.E. Electronics &amp; Communication Engineering
            </h3>
            <p className="mt-3 text-muted-foreground">
              Kalaignar Karunanidhi Institute of Technology — Coimbatore
            </p>
          </div>
        </Reveal>

        {/* Certifications */}
        <Reveal delay={0.1} className="md:col-span-5">
          <div className="h-full rounded-xl border border-border bg-card p-8 md:p-10">
            <h4 className="mb-5 font-display text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Certifications
            </h4>
            <ul className="space-y-4">
              {CERTS.map((c) => (
                <li key={c.org} className="border-b border-border pb-4 last:border-0 last:pb-0">
                  <p className="font-display text-sm font-semibold text-foreground">{c.org}</p>
                  <p className="text-sm text-muted-foreground">{c.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Soft skills */}
        <Reveal delay={0.15} className="md:col-span-12">
          <div className="rounded-xl border border-border bg-card p-8 md:p-10">
            <h4 className="mb-5 font-display text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Soft Skills
            </h4>
            <div className="flex flex-wrap gap-2">
              {SOFT.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-border px-3 py-1.5 font-display text-sm font-medium text-foreground"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
