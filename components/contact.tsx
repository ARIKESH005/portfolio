'use client'

import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from './reveal'

const LINKS = [
  { label: 'Email', value: 'kovaiarikesh@gmail.com', href: 'mailto:kovaiarikesh@gmail.com' },
  { label: 'GitHub', value: 'github.com', href: 'https://github.com' },
  { label: 'LinkedIn', value: 'linkedin.com', href: 'https://linkedin.com' },
  { label: 'LeetCode', value: 'leetcode.com', href: 'https://leetcode.com' },
]

export function Contact() {
  return (
    <section id="contact" className="px-6 pb-10 pt-20 md:px-10 md:pt-28">
      <div className="mb-10 flex items-baseline gap-4 border-b border-border pb-4">
        <span className="font-mono text-xs tracking-widest text-muted-foreground">08</span>
        <h2 className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-foreground">
          Contact
        </h2>
      </div>

      <Reveal>
        <a href="mailto:kovaiarikesh@gmail.com" className="group block">
          <motion.h2
            className="font-display text-[14vw] font-extrabold leading-[0.85] tracking-tighter text-foreground md:text-[11vw]"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Let&apos;s
          </motion.h2>
          <span className="flex items-center gap-4 font-display text-[14vw] font-extrabold leading-[0.85] tracking-tighter text-muted-foreground transition-colors group-hover:text-foreground md:text-[11vw]">
            talk
            <ArrowUpRight className="size-[8vw] transition-transform group-hover:translate-x-2 group-hover:-translate-y-2 md:size-[6vw]" />
          </span>
        </a>
      </Reveal>

      <div className="mt-16 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {LINKS.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target={l.href.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
            className="group flex flex-col gap-2 bg-card p-6 transition-colors hover:bg-accent"
          >
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors group-hover:text-accent-foreground/60">
              {l.label}
            </span>
            <span className="font-display text-base font-semibold text-foreground transition-colors group-hover:text-accent-foreground">
              {l.value}
            </span>
          </a>
        ))}
      </div>

      <footer className="mt-14 flex flex-col items-start justify-between gap-2 border-t border-border pt-6 md:flex-row md:items-center">
        <p className="font-display text-sm font-semibold text-foreground">Arikesh Prabu S</p>
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Building with code · Competing with discipline
        </p>
      </footer>
    </section>
  )
}
