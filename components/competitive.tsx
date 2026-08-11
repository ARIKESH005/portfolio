'use client'

import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'motion/react'
import { Reveal, SectionLabel } from './reveal'

function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setVal(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, to])

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  )
}

const LEETCODE = [
  { value: 120, suffix: '+', label: 'Problems Solved' },
  { value: 50, suffix: '', label: 'Days Badge' },
  { value: 1, suffix: '', label: 'Badge Earned' },
]

const CODECHEF = [
  { value: 120, suffix: '+', label: 'Problems Solved' },
  { value: 2, suffix: '★', label: 'Star Rating' },
  { value: 1113, suffix: '', label: 'Max Rating' },
  { value: 46, suffix: '+', label: 'Contests' },
]

export function Competitive() {
  return (
    <section id="competitive" className="px-6 py-20 md:px-10 md:py-28">
      <SectionLabel index="05" title="Competitive Programming" />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* LeetCode */}
        <Reveal className="rounded-xl border border-border bg-card p-8">
          <h3 className="font-display text-xl font-bold tracking-tight text-foreground">
            LeetCode
          </h3>
          <div className="mt-8 grid grid-cols-3 gap-4">
            {LEETCODE.map((s) => (
              <div key={s.label}>
                <p className="font-display text-4xl font-extrabold tracking-tighter text-foreground md:text-5xl">
                  <Counter to={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-xs leading-snug text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* CodeChef */}
        <Reveal delay={0.1} className="rounded-xl border border-border bg-card p-8">
          <h3 className="font-display text-xl font-bold tracking-tight text-foreground">
            CodeChef
          </h3>
          <div className="mt-8 grid grid-cols-4 gap-4">
            {CODECHEF.map((s) => (
              <div key={s.label}>
                <p className="font-display text-3xl font-extrabold tracking-tighter text-foreground md:text-4xl">
                  <Counter to={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-xs leading-snug text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2 border-t border-border pt-5">
            <p className="font-display text-sm text-foreground">
              <span className="text-muted-foreground">Highest Rank</span> — 278 in Starters 224
            </p>
            <p className="font-display text-sm text-foreground">
              <span className="text-muted-foreground">Global Rank</span> — 40,711
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
