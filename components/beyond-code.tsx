'use client'

import { motion } from 'motion/react'
import { Timer, Users, Basketball } from '@/components/icons'
import { Reveal, SectionLabel } from './reveal'

const SPORTS = [
  {
    icon: Timer,
    name: '400M Athletics',
    role: 'Sprinter',
    traits: ['Discipline', 'Speed', 'Endurance', 'Competitive Mindset'],
  },
  {
    icon: Users,
    name: 'Kho-Kho',
    role: 'Team Player',
    traits: ['Teamwork', 'Agility', 'Strategy', 'Coordination'],
  },
  {
    icon: Basketball,
    name: 'Basketball',
    role: 'Team Player',
    traits: ['Teamwork', 'Decision-Making', 'Coordination', 'Competitive Spirit'],
  },
]

export function BeyondCode() {
  return (
    <section id="beyond" className="bg-accent px-6 py-24 text-accent-foreground md:px-10 md:py-32">
      <div className="mb-10 flex items-baseline gap-4 border-b border-accent-foreground/20 pb-4">
        <span className="font-mono text-xs tracking-widest text-accent-foreground/50">06</span>
        <h2 className="font-display text-xs font-semibold uppercase tracking-[0.3em]">
          Beyond Code
        </h2>
      </div>

      <Reveal>
        <p className="max-w-4xl font-display text-3xl font-bold leading-tight tracking-tight md:text-6xl">
          Technology builds my skills. Sport builds my mindset.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {SPORTS.map((s, i) => (
          <Reveal key={s.name} delay={i * 0.12}>
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 250, damping: 18 }}
              className="group flex h-full flex-col rounded-xl border border-accent-foreground/15 p-8 transition-colors hover:bg-accent-foreground/5"
            >
              <s.icon className="size-8 text-accent-foreground/80" strokeWidth={1.5} />
              <h3 className="mt-8 font-display text-3xl font-bold tracking-tight">{s.name}</h3>
              <p className="mt-1 font-mono text-xs uppercase tracking-widest text-accent-foreground/50">
                {s.role}
              </p>
              <ul className="mt-6 flex flex-1 flex-col justify-end gap-2 pt-4">
                {s.traits.map((t) => (
                  <li
                    key={t}
                    className="flex items-center gap-3 border-t border-accent-foreground/10 pt-2 font-display text-sm font-medium"
                  >
                    <span className="size-1 rounded-full bg-accent-foreground/50" />
                    {t}
                  </li>
                ))}
              </ul>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
