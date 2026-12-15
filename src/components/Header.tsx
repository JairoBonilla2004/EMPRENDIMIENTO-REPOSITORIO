import { motion, useScroll } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { track } from '../lib/track'
import { useNavigation } from '../lib/useNavigation'
import { Container } from './ui'

const links = [
  ['contexto','Contexto'], ['producto','Producto'], ['beneficios','Beneficios'], ['proceso','Proceso'],
  ['validacion','Validación'], ['publico','Público'], ['faq','Preguntas'],
]
const labels: Record<string, string> = {
  ...Object.fromEntries(links), inicio: 'Inicio', contacto: 'Contacto',
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#inicio" className="flex items-center gap-2.5" aria-label="MicoBloque, inicio">
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden>
        <rect width="40" height="40" rx="11" fill={light ? '#f3ecdd' : '#14281f'} />
        <rect x="8" y="16" width="24" height="13" rx="2.5" fill={light ? '#14281f' : '#f3ecdd'} />
        <path d="M13 16c0-5 3-8 7-8s7 3 7 8" fill="none" stroke="#c9663d" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
      <span className={`font-display text-xl font-semibold ${light ? 'text-cream-50' : 'text-forest-900'}`}>
        Mico<span className="brand-accent">Bloque</span>
      </span>
    </a>
  )
}

export function Header() {
  const current = useNavigation()
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    if (!open) return
    const close = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); toggle.current?.focus() }
    }
    const wide = matchMedia('(min-width: 960px)')
    const reset = () => setOpen(false)
    wide.addEventListener('change', reset)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('keydown', close)
      wide.removeEventListener('change', reset)
    }
  }, [open])

  return (
    <header className="site-head" onBlur={e => {
      if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
    }}>
      <a href="#inicio" className="skip">Saltar al contenido</a>
      <Container className="bar">
        <div onClickCapture={() => setOpen(false)}><Logo /></div>
        <button ref={toggle} aria-expanded={open} aria-controls="principal"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'} className="menu-switch"
          onClick={() => setOpen(!open)}>
          <span>{labels[current]}</span>{open ? <X /> : <Menu />}
        </button>
        <nav id="principal" aria-label="Principal" data-open={open} data-native-scroll>
          {links.map(([id, name]) => (
            <a key={id} href={'#' + id} onClick={() => setOpen(false)}
              aria-current={current === id ? 'location' : undefined}>
              {name}
            </a>
          ))}
          <a className="pill dark" href="#contacto" aria-current={current === 'contacto' ? 'location' : undefined}
            onClick={() => { setOpen(false); track('cta_click', { lugar: 'header' }) }}>
            Solicitar muestra <ArrowUpRight size={16} />
          </a>
        </nav>
      </Container>
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
    </header>
  )
}
