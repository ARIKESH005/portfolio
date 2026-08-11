'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Beyond Code', href: '#beyond' },
  { label: 'Contact', href: '#contact' },
]

export function SiteNav() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="flex items-center justify-between px-6 py-6 md:px-10">
      <a
        href="#home"
        className="font-display text-sm font-semibold tracking-tight text-foreground"
      >
        © Arikesh Prabu
      </a>

      <div className="hidden items-center gap-8 md:flex">
        {LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="group relative font-display text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
          >
            {l.label}
            <span className="absolute -bottom-1 left-0 h-px w-0 bg-foreground transition-all duration-300 group-hover:w-full" />
          </a>
        ))}
      </div>

      <button
        onClick={() => setOpen((v) => !v)}
        className="md:hidden"
        aria-label={open ? 'Close menu' : 'Open menu'}
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-full z-50 mx-4 mt-2 rounded-xl border border-border bg-card p-4 shadow-xl md:hidden">
          <div className="flex flex-col">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-border py-3 font-display text-base font-medium text-foreground last:border-0"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
