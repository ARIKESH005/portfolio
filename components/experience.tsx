import { Reveal, SectionLabel } from './reveal'

const TECH = [
  'Python',
  'Scikit-learn',
  'XGBoost',
  'Random Forest',
  'Data Preprocessing',
  'Model Evaluation',
]

export function Experience() {
  return (
    <section id="experience" className="px-6 py-20 md:px-10 md:py-28">
      <SectionLabel index="04" title="Experience" />
      <Reveal>
        <div className="grid gap-8 rounded-xl border border-border bg-card p-8 md:grid-cols-12 md:p-12">
          <div className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              1 Month · Internship
            </p>
            <h3 className="mt-4 font-display text-2xl font-bold leading-tight tracking-tight text-foreground md:text-3xl">
              Machine Learning Intern
            </h3>
            <p className="mt-2 font-display text-base font-medium text-muted-foreground">
              AMTDC, IIT Madras Research Park
            </p>
          </div>
          <div className="md:col-span-8">
            <p className="max-w-xl leading-relaxed text-foreground">
              Worked on machine-learning models for{' '}
              <span className="font-semibold">energy consumption prediction</span> — covering
              data preprocessing, model training and evaluation to improve predictive accuracy.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {TECH.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-border px-3 py-1.5 font-display text-sm font-medium text-foreground"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
