import {
  Building2,
  CircleCheck,
  Clock,
  Factory,
  Feather,
  FlaskConical,
  Hammer,
  Layers,
  Recycle,
  Ruler,
  Sprout,
  Thermometer,
  Truck,
} from 'lucide-react'
import lote from '../assets/lote-replicas.jpeg'
import molde from '../assets/prototipo-molde.jpeg'
import { Container, Eyebrow, Reveal } from './ui'

/* ───────────── Problema ───────────── */
export function Problem() {
  const items = [
    {
      n: '01',
      t: 'Construcción de alto consumo energético',
      d: 'La industria de la construcción demanda grandes cantidades de energía, y eso impulsa la búsqueda de alternativas más ecológicas.',
    },
    {
      n: '02',
      t: 'Residuos que no encuentran uso',
      d: 'El aserrín, la cascarilla y el bagazo suelen descartarse. Son exactamente el alimento que el micelio transforma en material sólido.',
    },
    {
      n: '03',
      t: 'Poca información técnica disponible',
      d: 'Arquitectos y constructoras dudan de los biomateriales por falta de datos claros. Por eso publicamos el estado real de cada ensayo.',
    },
  ]
  return (
    <section className="bg-forest-950 py-24 text-cream-50 sm:py-32">
      <Container>
        <Reveal className="max-w-3xl">
          <Eyebrow light>El punto de partida</Eyebrow>
          <h2 className="mt-5 text-4xl leading-tight font-semibold sm:text-5xl">
            Construir interiores no debería costarle tanto al planeta.
          </h2>
        </Reveal>
        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-cream-50/10 md:grid-cols-3">
          {items.map((it, i) => (
            <Reveal key={it.n} delay={i * 0.1} className="bg-forest-900 p-8 sm:p-10">
              <span className="font-display text-5xl text-clay-500/80">{it.n}</span>
              <h3 className="mt-6 text-xl font-semibold">{it.t}</h3>
              <p className="mt-3 leading-relaxed text-cream-200/80">{it.d}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

/* ───────────── Producto ───────────── */
export function Product() {
  const specs = [
    { icon: Ruler, k: 'Formato', v: '230 × 114 × 65 mm (molde T3)' },
    { icon: Sprout, k: 'Micelio', v: 'Pleurotus ostreatus' },
    { icon: Recycle, k: 'Sustrato', v: 'Aserrín, cascarilla y bagazo' },
    { icon: Layers, k: 'Uso objetivo', v: 'Divisiones interiores no estructurales' },
  ]
  return (
    <section id="producto" className="bg-cream-50 py-24 sm:py-32">
      <Container className="grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <div className="relative">
            <img
              src={molde}
              alt="Prototipo de bloque de micelio en molde de cartón, identificado con etiqueta de laboratorio"
              loading="lazy"
              className="aspect-[4/5] w-full rounded-[2rem] object-cover object-[50%_35%] shadow-xl ring-1 ring-forest-900/10"
            />
            <div className="absolute -right-3 -bottom-5 max-w-[15rem] rounded-2xl bg-forest-900 p-5 text-cream-50 shadow-2xl sm:-right-6">
              <p className="font-display text-lg leading-snug">
                Cada bloque se cultiva en laboratorio y se rastrea por lote.
              </p>
            </div>
          </div>
        </Reveal>
        <div>
          <Reveal>
            <Eyebrow>El producto</Eyebrow>
            <h2 className="mt-5 text-4xl leading-tight font-semibold text-forest-950 sm:text-5xl">
              Un ladrillo vivo que crece hasta tomar forma.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              El micelio, la red de raíces de los hongos, coloniza residuos vegetales dentro de un molde y los une
              en un bloque compacto. Sin horno de cocción y con materia prima que normalmente se descarta.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {specs.map((s, i) => (
              <Reveal key={s.k} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-forest-900/10 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg">
                  <s.icon className="text-clay-500" size={22} />
                  <p className="mt-3 text-xs font-semibold tracking-wider text-muted uppercase">{s.k}</p>
                  <p className="mt-1 font-semibold text-forest-900">{s.v}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

/* ───────────── Beneficios ───────────── */
export function Benefits() {
  const items = [
    {
      icon: Recycle,
      t: 'Economía circular',
      d: 'Convierte residuos agroindustriales locales en material de construcción.',
    },
    {
      icon: Thermometer,
      t: 'Cultivo a baja temperatura',
      d: 'Incubación a temperatura ambiente, sin hornos de cocción como el ladrillo cerámico.',
    },
    {
      icon: Feather,
      t: 'Diseñado para interiores',
      d: 'Pensado para divisiones no estructurales, donde la ligereza y la sostenibilidad cuentan.',
    },
    {
      icon: Truck,
      t: 'Cadena corta local',
      d: 'Insumos y producción cercanos a Quito, con menor huella logística.',
    },
    {
      icon: FlaskConical,
      t: 'Respaldo académico',
      d: 'Desarrollado con el Laboratorio de Botánica IASA de la Universidad de las Fuerzas Armadas ESPE.',
    },
    {
      icon: Building2,
      t: 'Pedidos para obra',
      d: 'Precio piloto objetivo de USD 1,80 por unidad en pedidos desde 100 unidades.',
    },
  ]
  return (
    <section id="beneficios" className="bg-cream-100 py-24 sm:py-32">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>Beneficios</Eyebrow>
          <h2 className="mt-5 text-4xl font-semibold text-forest-950 sm:text-5xl">
            Pensado para quien diseña y construye
          </h2>
        </Reveal>
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((b, i) => (
            <Reveal key={b.t} delay={(i % 3) * 0.08}>
              <article className="group h-full rounded-3xl bg-cream-50 p-8 ring-1 ring-forest-900/5 transition hover:-translate-y-1.5 hover:shadow-xl hover:shadow-forest-900/10">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest-900 text-cream-50 transition group-hover:bg-clay-500">
                  <b.icon size={22} />
                </span>
                <h3 className="mt-6 text-xl font-semibold text-forest-950">{b.t}</h3>
                <p className="mt-2 leading-relaxed text-muted">{b.d}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

/* ───────────── Proceso ───────────── */
export function Process() {
  const steps = [
    { icon: Recycle, t: 'Recolección', d: 'Aserrín, cascarilla y bagazo de proveedores locales.' },
    { icon: FlaskConical, t: 'Preparación', d: 'Formulación del sustrato y control de pH en condiciones estériles.' },
    { icon: Sprout, t: 'Inoculación', d: 'Se siembra el micelio en moldes con réplicas por tratamiento.' },
    { icon: Clock, t: 'Incubación', d: 'Colonización a temperatura ambiente con seguimiento a 7, 14 y 21 días.' },
    { icon: Hammer, t: 'Control y entrega', d: 'Revisión de unidades conformes y entrega por lote.' },
  ]
  return (
    <section id="proceso" className="bg-cream-50 py-24 sm:py-32">
      <Container>
        <Reveal className="max-w-2xl">
          <Eyebrow>Cómo se hace</Eyebrow>
          <h2 className="mt-5 text-4xl font-semibold text-forest-950 sm:text-5xl">
            De residuo a bloque en cinco pasos
          </h2>
        </Reveal>
        <ol className="relative mt-16 grid gap-10 md:grid-cols-5 md:gap-6">
          <div
            aria-hidden
            className="absolute top-7 right-[10%] left-[10%] hidden h-px bg-gradient-to-r from-transparent via-forest-900/25 to-transparent md:block"
          />
          {steps.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.1}>
              <li className="relative flex gap-5 md:block md:text-center">
                <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full bg-forest-900 text-cream-50 ring-8 ring-cream-50 md:mx-auto">
                  <s.icon size={22} />
                </span>
                <div>
                  <p className="text-xs font-bold tracking-widest text-clay-500 md:mt-5">PASO {i + 1}</p>
                  <h3 className="mt-1 text-lg font-semibold text-forest-950">{s.t}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.d}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-20">
          <figure className="overflow-hidden rounded-[2rem] bg-forest-900 shadow-xl">
            <img
              src={lote}
              alt="Seis bloques de micelio en moldes de cartón alineados sobre una mesa de laboratorio, numerados del 1 al 6"
              loading="lazy"
              className="max-h-[28rem] w-full object-cover object-[50%_40%]"
            />
            <figcaption className="flex flex-col gap-1 p-6 text-cream-50 sm:flex-row sm:items-center sm:justify-between">
              <span className="font-display text-xl">Lote de seis réplicas en laboratorio</span>
              <span className="text-sm text-cream-200/80">Registramos cada réplica para comparar resultados.</span>
            </figcaption>
          </figure>
        </Reveal>
      </Container>
    </section>
  )
}

/* ───────────── Validación (transparencia) ───────────── */
export function Validation() {
  const rows = [
    { t: 'Interés de arquitectos y diseñadores', s: 'En validación', d: 'Entrevistas con ficha técnica del producto.' },
    { t: 'Requisitos técnicos para divisiones interiores', s: 'En ensayo', d: 'Pruebas físicas, mecánicas y de seguridad.' },
    { t: 'Costo variable por unidad', s: 'Lote piloto', d: 'Registro de insumos, energía y mermas.' },
    { t: 'Homogeneidad de las unidades', s: 'En ensayo', d: 'Tres lotes pequeños comparados entre sí.' },
  ]
  return (
    <section id="validacion" className="bg-forest-900 py-24 text-cream-50 sm:py-32">
      <Container className="grid gap-14 lg:grid-cols-[1fr_1.15fr]">
        <Reveal>
          <Eyebrow light>Transparencia</Eyebrow>
          <h2 className="mt-5 text-4xl leading-tight font-semibold sm:text-5xl">
            Estamos en fase piloto, y lo decimos con claridad.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-cream-200/85">
            MicoBloque aún no es un producto certificado. Estamos probando que cumpla requisitos técnicos y que
            tenga sentido económico. Quien se una ahora participa en el desarrollo y recibe resultados antes que
            nadie.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {['ODS 9', 'ODS 11', 'ODS 12', 'ODS 13'].map((o) => (
              <span key={o} className="rounded-full border border-cream-50/20 px-4 py-1.5 text-sm font-medium">
                {o}
              </span>
            ))}
          </div>
        </Reveal>
        <ul className="space-y-3">
          {rows.map((r, i) => (
            <Reveal key={r.t} delay={i * 0.08}>
              <li className="flex items-start gap-4 rounded-2xl bg-forest-800/70 p-5 ring-1 ring-cream-50/10">
                <Factory className="mt-1 shrink-0 text-clay-500" size={20} />
                <div className="flex-1">
                  <p className="font-semibold">{r.t}</p>
                  <p className="mt-0.5 text-sm text-cream-200/75">{r.d}</p>
                </div>
                <span className="shrink-0 rounded-full bg-clay-500/20 px-3 py-1 text-xs font-semibold text-clay-100">
                  {r.s}
                </span>
              </li>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}

/* ───────────── Para quién ───────────── */
export function Audience() {
  const list = [
    'Estudios de arquitectura y diseño interior pequeños y medianos',
    'Constructoras pequeñas y medianas',
    'Proyectos de interiorismo con enfoque sostenible',
    'Ferias, exhibiciones y stands temporales',
  ]
  return (
    <section className="bg-cream-50 py-20 sm:py-24">
      <Container>
        <Reveal>
          <div className="grid gap-10 rounded-[2rem] bg-cream-100 p-8 sm:p-12 lg:grid-cols-2 lg:items-center">
            <div>
              <Eyebrow>Para quién es</Eyebrow>
              <h2 className="mt-5 text-3xl font-semibold text-forest-950 sm:text-4xl">
                Profesionales de Quito y el Valle de los Chillos
              </h2>
            </div>
            <ul className="space-y-3">
              {list.map((l) => (
                <li key={l} className="flex items-start gap-3 text-forest-900">
                  <CircleCheck className="mt-0.5 shrink-0 text-forest-500" size={20} />
                  {l}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
