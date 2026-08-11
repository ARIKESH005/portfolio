import { Reveal, SectionLabel } from './reveal'

const GROUPS: { title: string; items: string[] }[] = [
  { title: 'Programming', items: ['Java', 'C', 'Python Basics'] },
  { title: 'Frontend', items: ['HTML', 'CSS', 'JavaScript'] },
  { title: 'Backend', items: ['Spring Boot', 'REST APIs', 'Spring Security', 'JWT'] },
  { title: 'Database', items: ['MySQL'] },
  { title: 'Concepts', items: ['OOP', 'DSA', 'DBMS'] },
  {
    title: 'Machine Learning',
    items: ['Scikit-learn', 'XGBoost', 'Random Forest', 'Data Preprocessing'],
  },
  { title: 'Tools', items: ['Git', 'GitHub', 'IntelliJ IDEA', 'VS Code'] },
]

export function Skills() {
  return (
    <section id="skills" className="px-6 py-20 md:px-10 md:py-28">
      <SectionLabel index="02" title="Skills" />
      <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {GROUPS.map((g, i) => (
          <Reveal
            key={g.title}
            delay={(i % 3) * 0.08}
            className="group bg-card p-7 transition-colors hover:bg-accent"
          >
            <h3 className="mb-5 font-display text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground transition-colors group-hover:text-accent-foreground/70">
              {g.title}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((it) => (
                <li
                  key={it}
                  className="rounded-full border border-border px-3 py-1.5 font-display text-sm font-medium text-foreground transition-colors group-hover:border-accent-foreground/25 group-hover:text-accent-foreground"
                >
                  {it}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
