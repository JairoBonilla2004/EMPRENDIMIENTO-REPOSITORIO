import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { track } from '../lib/track'
import { Container } from './ui'

const links = [
  { href: '#producto', label: 'Producto' },
  { href: '#beneficios', label: 'Beneficios' },
  { href: '#proceso', label: 'Proceso' },
  { href: '#validacion', label: 'Validación' },
  { href: '#faq', label: 'Preguntas' },
]

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#inicio" className="flex items-center gap-2.5" aria-label="MicoBloque, inicio">
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden>
        <rect width="40" height="40" rx="11" fill={light ? '#f3ecdd' : '#14281f'} />
        <rect x="8" y="16" width="24" height="13" rx="2.5" fill={light ? '#14281f' : '#f3ecdd'} />
        <path d="M13 16c0-5 3-8 7-8s7 3 7 8" fill="none" stroke="#c9663d" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
      <span className={`font-display text-xl font-semibold ${light ? 'text-cream-50' : 'text-forest-900'}`}>
        Mico<span className="text-clay-500">Bloque</span>
      </span>
    </a>
  )
}

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-cream-50/85 shadow-[0_1px_0_rgba(20,40,31,.08)] backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <Container className="flex h-16 items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-forest-800 transition hover:text-clay-600">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="#contacto"
            onClick={() => track('cta_click', { lugar: 'header' })}
            className="hidden rounded-full bg-forest-900 px-5 py-2.5 text-sm font-semibold text-cream-50 transition hover:bg-clay-600 sm:inline-block"
          >
            Solicitar muestra
          </a>
          <button
            className="grid h-10 w-10 place-items-center rounded-full text-forest-900 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </Container>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden bg-cream-50 md:hidden"
          >
            <Container className="flex flex-col gap-1 pb-5">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-2 py-3 font-medium text-forest-900"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contacto"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-full bg-clay-500 px-5 py-3 text-center font-semibold text-white"
              >
                Solicitar muestra
              </a>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
