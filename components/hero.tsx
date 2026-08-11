'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { Github, Linkedin, Leetcode } from '@/components/icons'

/*
 * HERO — faithful reconstruction of the reference composition.
 * Tunable via the CSS custom properties set on <section> below:
 *   --frame-w / --frame-h : frame dimensions
 *   --name-size           : giant name font-size
 *   --portrait-w/-h       : portrait box size (relative to frame)
 */

const SOCIALS = [
  { icon: Github, label: 'GitHub', href: 'https://github.com/ARIKESH005' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/arikesh-prabu-s-52251b410/' },
  { icon: Leetcode, label: 'LeetCode', href: 'https://leetcode.com/u/711523bec009/' },
]

const NAV = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-3 py-6 md:px-6"
      style={
        {
          '--frame-w': 'min(84vw, 1360px)',
          '--frame-h': 'min(88vh, 860px)',
        } as React.CSSProperties
      }
    >
      {/* ---------- FRAME ---------- */}
      <motion.div
        initial={{ opacity: 0, scale: 0.985 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease }}
        className="relative rounded-[24px] border-2 border-foreground bg-card shadow-[0_30px_80px_-20px_rgba(0,0,0,0.35)]"
        style={{ width: 'var(--frame-w)', height: 'var(--frame-h)' }}
      >
        {/* ---------- PORTRAIT ---------- */}
        <div className="absolute inset-0 overflow-hidden rounded-[22px]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease }}
            className="absolute inset-y-0 left-1/2 w-full -translate-x-1/2"
          >
            <Image
              src="/arikesh.png"
              alt="Arikesh Prabu, monochrome profile portrait"
              fill
              priority
              sizes="100vw"
              className="grayscale-img object-contain object-center scale-[1.5]"
            />
          </motion.div>
        </div>

        {/* ---------- NAV ---------- */}
        <motion.nav
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease }}
          className="absolute inset-x-0 top-0 z-40 flex items-center justify-between px-5 py-4 md:px-9 md:py-6"
        >
          <a
            href="#home"
            className="font-display text-[11px] font-semibold tracking-tight text-foreground sm:text-sm"
          >
            © Arikesh Prabu · Developer
          </a>

          <div className="flex items-center gap-5 md:gap-12">
            {NAV.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative hidden font-display text-[13px] font-medium text-foreground sm:inline-block md:text-sm"
              >
                {l.label}

                <span className="absolute -bottom-1 left-0 h-px w-0 bg-foreground transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>
        </motion.nav>

        {/* ---------- SOCIALS ---------- */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.65, ease }}
          className="absolute bottom-5 left-5 z-40 flex flex-col gap-4 md:bottom-8 md:left-9"
        >
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              className="text-foreground transition-transform hover:-translate-y-0.5"
            >
              <s.icon className="size-[17px] md:size-[19px]" />
            </a>
          ))}
        </motion.div>

        {/* ---------- ROLE TEXT ---------- */}
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.65, ease }}
          className="absolute bottom-5 right-5 z-40 rounded-md bg-card/80 px-2 py-1 text-right backdrop-blur-sm md:bottom-7 md:right-9 md:rounded-none md:bg-transparent md:px-0 md:py-0 md:backdrop-blur-none"
        >
          <p className="font-display text-[clamp(22px,3.4vw,46px)] font-bold leading-[1.02] tracking-tight text-foreground">
            Software Developer
          </p>

          <p className="font-display text-[clamp(22px,3.4vw,46px)] font-bold leading-[1.02] tracking-tight text-foreground">
            Backend Developer
          </p>
        </motion.div>
      </motion.div>

      {/* ---------- GIANT NAME ---------- */}
      <motion.h1
        initial={{ opacity: 0, scale: 1.03 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.1, ease }}
        className="pointer-events-none absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-display font-extrabold leading-none tracking-[-0.035em] text-foreground"
        style={{ fontSize: 'clamp(3.5rem, 13.2vw, 15rem)' }}
      >
        <span>Arike</span>
        <span style={{ opacity: 0.40 }}>sh</span>
        {' '}
        <span style={{ opacity: 0.25 }}>P</span>
        <span>rabu</span>
      </motion.h1>
    </section>
  )
}