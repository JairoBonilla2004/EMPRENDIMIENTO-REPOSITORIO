import { motion } from 'framer-motion'
import { ArrowRight, FlaskConical, Leaf, MapPin } from 'lucide-react'
import bloque from '../assets/bloque-lateral.jpeg'
import { track } from '../lib/track'
import { Container } from './ui'

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-cream-50 pt-28 pb-20 sm:pt-36 lg:pb-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-40 h-[38rem] w-[38rem] rounded-full bg-forest-100/70 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 -left-32 h-96 w-96 rounded-full bg-clay-100/60 blur-3xl"
      />
      <Container className="relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-forest-900/10 bg-white/70 px-4 py-1.5 text-xs font-semibold text-forest-800 backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-clay-500 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-clay-500" />
            </span>
            Piloto abierto · Quito y Valle de los Chillos
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-[2.6rem] leading-[1.04] font-semibold text-forest-950 sm:text-6xl lg:text-[4.2rem]"
          >
            Tus muros interiores,{' '}
            <em className="font-display text-clay-500 italic">cultivados</em> y no extraídos.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.8 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
          >
            MicoBloque desarrolla ladrillos de micelio a partir de aserrín, cascarilla y bagazo para{' '}
            <strong className="font-semibold text-forest-900">divisiones interiores no estructurales</strong>. Un
            material que nace de residuos agroindustriales, no de hornos.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.34, duration: 0.8 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#contacto"
              onClick={() => track('cta_click', { lugar: 'hero_muestra' })}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-clay-500 px-7 py-4 font-semibold text-white shadow-lg shadow-clay-500/25 transition hover:bg-clay-600"
            >
              Solicitar muestra piloto
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </a>
            <a
              href="#producto"
              onClick={() => track('cta_click', { lugar: 'hero_conocer' })}
              className="inline-flex items-center justify-center rounded-full border border-forest-900/20 px-7 py-4 font-semibold text-forest-900 transition hover:border-forest-900 hover:bg-white"
            >
              Conocer el producto
            </a>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
            className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium text-forest-800"
          >
            <li className="flex items-center gap-2">
              <Leaf size={16} className="text-forest-500" /> Origen agroindustrial
            </li>
            <li className="flex items-center gap-2">
              <FlaskConical size={16} className="text-forest-500" /> Desarrollo en laboratorio ESPE
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={16} className="text-forest-500" /> Producción local
            </li>
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-[2rem] shadow-2xl shadow-forest-950/25 ring-1 ring-forest-900/10">
            <img
              src={bloque}
              alt="Bloque de micelio de MicoBloque visto de lado, con textura de fibras vegetales cubiertas de micelio blanco"
              className="aspect-[4/5] w-full object-cover object-[35%_40%] sm:aspect-[5/5]"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/55 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3 text-cream-50">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-cream-200">Formato T3</p>
                <p className="font-display text-xl">230 × 114 × 65 mm</p>
              </div>
              <span className="rounded-full bg-cream-50/90 px-3 py-1 text-xs font-semibold text-forest-900 backdrop-blur">
                Prototipo real
              </span>
            </div>
          </div>
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
            className="absolute -top-5 -left-4 hidden rounded-2xl bg-white px-4 py-3 shadow-xl ring-1 ring-forest-900/5 sm:block"
          >
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">Precio piloto objetivo</p>
            <p className="font-display text-2xl font-semibold text-forest-900">
              USD 1,80 <span className="text-sm font-normal text-muted">/ unidad</span>
            </p>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
