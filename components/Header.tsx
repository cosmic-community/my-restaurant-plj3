'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const links = [
  { href: '/menu', label: 'Menu' },
  { href: '/locations', label: 'Locations' },
  { href: '/reviews', label: 'Reviews' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-40 border-b border-stone-800 bg-stone-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" onClick={() => setOpen(false)} className="font-serif text-2xl font-bold">
          My Restaurant
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={`text-sm font-medium hover:text-amber-400 ${pathname === link.href ? 'text-amber-400' : 'text-stone-300'}`}>
              {link.label}
            </Link>
          ))}
          <Link href="/locations" className="rounded-full bg-amber-500 px-5 py-2 text-sm font-semibold text-stone-950 hover:bg-amber-400">
            Reserve a Table
          </Link>
        </nav>
        <button onClick={() => setOpen(!open)} className="text-2xl md:hidden" aria-label="Toggle menu" aria-expanded={open}>
          {open ? '✕' : '☰'}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-4 border-t border-stone-800 px-6 py-5 md:hidden">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="text-lg">
              {link.label}
            </Link>
          ))}
          <Link href="/locations" onClick={() => setOpen(false)} className="rounded-full bg-amber-500 px-5 py-3 text-center font-semibold text-stone-950">
            Reserve a Table
          </Link>
        </nav>
      )}
    </header>
  )
}