'use client'

import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Reveal, SectionLabel } from './reveal'

const FEATURED = {
  title: 'JWT-Based Student Outpass Management System',
  stack: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
  desc: 'A secure, role-based web application for student outpass requests and approvals.',
  features: [
    'JWT Authentication',
    'Role-Based Authorization',
    'REST APIs',
    'Spring Data JPA + Hibernate',
    'BCrypt Password Encryption',
    'Input Validation & Exception Handling',
    'Controller / Service / Repository / DTO / Entity architecture',
    'Responsive frontend',
  ],
}

const OTHERS = [
  {
    title: 'Student Management System',
    stack: ['Java', 'DSA', 'Console'],
    desc: 'Java-based management system built on core data structures and algorithms.',
    features: [
      'LinkedList',
      'Stack',
      'Queue',
      'Merge Sort',
      'Selection Sort',
      'Binary Search',
      'Linear Search',
    ],
  },
  {
    title: 'Simple Banking System',
    stack: ['Java', 'OOP', 'Console'],
    desc: 'Console banking application demonstrating object-oriented design principles.',
    features: [
      'Abstraction',
      'Inheritance',
      'Polymorphism',
      'Encapsulation',
      'Custom Exception Handling',
      'Savings & Current Accounts',
    ],
  },
]

export function Projects() {
  return (
    <section id="projects" className="px-6 py-20 md:px-10 md:py-28">
      <SectionLabel index="03" title="Projects" />

      {/* Featured */}
      <Reveal>
        <motion.article
          whileHover={{ y: -4 }}
          transition={{ type: 'spring', stiffness: 250, damping: 20 }}
          className="group mb-6 rounded-xl border border-border bg-accent p-8 text-accent-foreground md:p-12"
        >
          <div className="mb-6 flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-widest text-accent-foreground/60">
              Featured
            </span>
            <ArrowUpRight className="size-6 text-accent-foreground/60 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </div>
          <h3 className="max-w-3xl font-display text-3xl font-bold leading-tight tracking-tight md:text-5xl">
            {FEATURED.title}
          </h3>
          <p className="mt-5 max-w-xl leading-relaxed text-accent-foreground/70">
            {FEATURED.desc}
          </p>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {FEATURED.features.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-2 text-sm text-accent-foreground/80"
                >
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-accent-foreground/50" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap content-start gap-2">
              {FEATURED.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-accent-foreground/25 px-3 py-1.5 font-display text-xs font-medium text-accent-foreground/90"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </motion.article>
      </Reveal>

      {/* Others */}
      <div className="grid gap-6 md:grid-cols-2">
        {OTHERS.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.1}>
            <motion.article
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 250, damping: 20 }}
              className="group h-full rounded-xl border border-border bg-card p-8"
            >
              <div className="mb-5 flex items-start justify-between">
                <div className="flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-border px-2.5 py-1 font-mono text-[11px] uppercase tracking-wide text-muted-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-foreground">
                {p.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{p.desc}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {p.features.map((f) => (
                  <span
                    key={f}
                    className="rounded-md bg-muted px-2 py-1 font-display text-xs font-medium text-foreground"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
