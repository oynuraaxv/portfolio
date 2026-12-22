import { useEffect, useRef, useState } from 'react'
import { profile, nav, header as t } from '../data.js'

// ekranda turgan bo‘lim
function useActive() {
  const [active, setActive] = useState('')
  useEffect(() => {
    const ids = [...nav.map((n) => n.id), 'aloqa']
    const update = () => {
      const atEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      const passed = ids.filter((id) => document.getElementById(id).getBoundingClientRect().top < window.innerHeight * 0.4)
      setActive(atEnd ? ids.at(-1) : (passed.at(-1) ?? ''))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  return active
}

export default function Header() {
  const active = useActive()
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggle.current.focus()
    }
    const wide = window.matchMedia('(min-width: 64rem)')
    const onWide = () => wide.matches && setOpen(false)
    document.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      document.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  const items = nav.map((n) => (
    <li key={n.id}>
      <a
        href={`#${n.id}`}
        aria-current={active === n.id ? 'true' : undefined}
        onClick={() => setOpen(false)}
        className="block border-b-2 border-transparent py-3 font-medium hover:text-berry aria-[current]:border-berry aria-[current]:font-bold lg:py-1.5"
      >
        {n.label}
      </a>
    </li>
  ))

  return (
    <div
      className="no-print sticky top-0 z-30 border-b border-line bg-blush"
      // menyudan tashqariga chiqilsa yopiladi
      onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      <div className="flex h-[var(--head)] items-center gap-4 px-[var(--pad)]">
        <a href="#" className="mr-auto font-display text-lg font-semibold whitespace-nowrap sm:text-2xl">
          {profile.name}
        </a>
        <nav aria-label={t.navLabel} className="hidden lg:block">
          <ul className="flex gap-8">{items}</ul>
        </nav>
        <a href="#aloqa" className="btn btn-primary max-sm:hidden lg:ml-6">
          {t.write}
        </a>
        <button ref={toggle} type="button" aria-expanded={open} aria-controls="menyu" onClick={() => setOpen(!open)} className="btn btn-line lg:hidden">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
          </svg>
          {t.menu}
        </button>
      </div>
      <nav id="menyu" aria-label={t.navLabel} hidden={!open} className="absolute inset-x-0 top-full border-b border-line bg-blush px-[var(--pad)] pb-5 shadow-[0_16px_24px_-20px_rgba(71,18,47,0.5)] lg:hidden">
        <ul className="divide-y divide-line">{items}</ul>
        <a href="#aloqa" onClick={() => setOpen(false)} className="btn btn-primary mt-4 w-full sm:hidden">
          {t.write}
        </a>
      </nav>
    </div>
  )
}
