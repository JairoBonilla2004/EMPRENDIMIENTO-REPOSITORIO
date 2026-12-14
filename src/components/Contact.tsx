import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Loader2, Plus } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { submitLead, track } from '../lib/track'
import { Logo } from './Header'
import { Container, Eyebrow, Reveal } from './ui'

const perfiles = ['Arquitecto/a', 'Diseñador/a de interiores', 'Constructora', 'Estudiante o investigador/a', 'Otro']
const intereses = [
  'Recibir una muestra física',
  'Reunión técnica',
  'Cotización (100 unidades o más)',
  'Solo quiero estar informado/a',
]

const input =
  'w-full rounded-xl border border-forest-900/15 bg-white px-4 py-3.5 text-forest-950 outline-none transition placeholder:text-muted/60 focus:border-clay-500 focus:ring-4 focus:ring-clay-500/15'

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    setStatus('loading')
    try {
      await submitLead({
        nombre: String(f.get('nombre')),
        correo: String(f.get('correo')),
        perfil: String(f.get('perfil')),
        empresa: String(f.get('empresa') ?? ''),
        interes: String(f.get('interes')),
        mensaje: String(f.get('mensaje') ?? ''),
      })
      setStatus('ok')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contacto" className="relative overflow-hidden bg-forest-950 py-24 sm:py-32">
      <div aria-hidden className="grain pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-clay-500/20 blur-3xl"
      />
      <Container className="relative grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <Reveal>
          <Eyebrow light>Únete al piloto</Eyebrow>
          <h2 className="mt-5 text-4xl leading-tight font-semibold text-cream-50 sm:text-5xl">
            Toca el material antes que nadie.
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-cream-200/85">
            Déjanos tus datos y te contactamos para coordinar una muestra, una reunión técnica o una cotización
            piloto. Sin compromiso de compra.
          </p>
          <ul className="mt-8 space-y-3 text-cream-50">
            {['Muestras limitadas para el piloto', 'Respuesta personal del equipo', 'Datos usados solo para este proyecto'].map(
              (t) => (
                <li key={t} className="flex items-center gap-3">
                  <CheckCircle2 size={18} className="text-clay-500" />
                  {t}
                </li>
              ),
            )}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-[2rem] bg-cream-50 p-6 shadow-2xl sm:p-9">
            <AnimatePresence mode="wait">
              {status === 'ok' ? (
                <motion.div
                  key="ok"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center"
                  role="status"
                >
                  <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-forest-100 text-forest-700">
                    <CheckCircle2 size={34} />
                  </span>
                  <h3 className="mt-6 text-2xl font-semibold text-forest-950">¡Gracias por sumarte!</h3>
                  <p className="mx-auto mt-3 max-w-sm text-muted">
                    Recibimos tu solicitud. Nuestro equipo te escribirá pronto con los siguientes pasos.
                  </p>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={onSubmit} className="space-y-4" exit={{ opacity: 0 }}>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-sm font-semibold text-forest-900">Nombre</span>
                      <input name="nombre" required autoComplete="name" placeholder="Tu nombre" className={input} />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-sm font-semibold text-forest-900">Correo</span>
                      <input
                        name="correo"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="tu@correo.com"
                        className={input}
                      />
                    </label>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-sm font-semibold text-forest-900">Perfil</span>
                      <select name="perfil" required defaultValue="" className={input}>
                        <option value="" disabled>
                          Selecciona
                        </option>
                        {perfiles.map((p) => (
                          <option key={p}>{p}</option>
                        ))}
                      </select>
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-sm font-semibold text-forest-900">
                        Estudio / empresa <span className="font-normal text-muted">(opcional)</span>
                      </span>
                      <input name="empresa" autoComplete="organization" placeholder="Nombre" className={input} />
                    </label>
                  </div>
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-semibold text-forest-900">¿Qué te interesa?</span>
                    <select name="interes" required defaultValue="" className={input}>
                      <option value="" disabled>
                        Selecciona
                      </option>
                      {intereses.map((p) => (
                        <option key={p}>{p}</option>
                      ))}
                    </select>
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-semibold text-forest-900">
                      Mensaje <span className="font-normal text-muted">(opcional)</span>
                    </span>
                    <textarea
                      name="mensaje"
                      rows={3}
                      placeholder="Cuéntanos sobre tu proyecto"
                      className={`${input} resize-none`}
                    />
                  </label>
                  {status === 'error' && (
                    <p role="alert" className="text-sm font-medium text-clay-600">
                      No pudimos enviar tu solicitud. Intenta de nuevo en unos minutos.
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-clay-500 px-7 py-4 font-semibold text-white shadow-lg shadow-clay-500/25 transition hover:bg-clay-600 disabled:opacity-70"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 size={18} className="animate-spin" /> Enviando…
                      </>
                    ) : (
                      'Quiero participar en el piloto'
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

/* ───────────── FAQ ───────────── */
const faqs = [
  {
    q: '¿Sirve para muros estructurales?',
    a: 'No. MicoBloque se desarrolla para divisiones interiores no estructurales. Los ensayos técnicos aún están en curso.',
  },
  {
    q: '¿Está certificado?',
    a: 'Todavía no. Estamos en fase piloto y validando requisitos físicos, mecánicos y de seguridad antes de ofrecerlo en serie.',
  },
  {
    q: '¿Cuánto cuesta?',
    a: 'El precio piloto objetivo es de USD 1,80 por unidad en pedidos de al menos 100 unidades. Es un valor de planificación que confirmaremos durante el piloto.',
  },
  {
    q: '¿Con qué se fabrica?',
    a: 'Con micelio de Pleurotus ostreatus que coloniza aserrín, cascarilla y bagazo dentro de moldes.',
  },
  {
    q: '¿Dónde entregan?',
    a: 'El piloto se concentra en Quito y el Valle de los Chillos.',
  },
  {
    q: '¿Qué pasa con mis datos?',
    a: 'Se usan únicamente para contactarte sobre este proyecto académico y de emprendimiento.',
  },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="bg-cream-50 py-24 sm:py-32">
      <Container className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <Eyebrow>Preguntas frecuentes</Eyebrow>
          <h2 className="mt-5 text-4xl font-semibold text-forest-950 sm:text-5xl">Lo que suelen preguntarnos</h2>
        </Reveal>
        <div className="divide-y divide-forest-900/10 border-y border-forest-900/10">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q}>
                <button
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  aria-expanded={isOpen}
                  onClick={() => {
                    setOpen(isOpen ? null : i)
                    if (!isOpen) track('faq_abierta', { pregunta: f.q })
                  }}
                >
                  <span className="font-display text-xl font-medium text-forest-950">{f.q}</span>
                  <Plus
                    size={22}
                    className={`shrink-0 text-clay-500 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 leading-relaxed text-muted">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="bg-forest-950 py-12 text-cream-200/80">
      <Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <Logo light />
        <p className="max-w-md text-sm leading-relaxed">
          Proyecto de emprendimiento · Gestión y Emprendimiento, Grupo 6. Universidad de las Fuerzas Armadas
          ESPE. Los datos técnicos y económicos son supuestos de planificación en validación.
        </p>
        <p className="text-sm">© {new Date().getFullYear()} MicoBloque</p>
      </Container>
    </footer>
  )
}
