import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import {
  Building2, CircleCheck, FlaskConical, Layers, MapPin, Recycle, Sprout,
  Thermometer, Wallet, Users, Scale, ClipboardCheck, Boxes,
} from 'lucide-react'
import { lot, mould } from '../lib/photos'
import { audience, benefits, goals, groups, problems, product, specs, steps, studies, validation } from '../content'
import { Container, Eyebrow, Reveal } from './ui'

export function Problem() {
  return (
    <section className="chapter night" id="contexto" tabIndex={-1}>
      <Container>
        <Reveal>
          <Eyebrow light>El punto de partida</Eyebrow>
          <h2>Repensamos la construcción desde el <em>aprovechamiento de los recursos.</em></h2>
        </Reveal>
        <div className="columns problems">
          {problems.map(([title, text], i) => {
            const Icon = [Thermometer, Recycle, Layers][i]
            return <article key={title}><Icon /><h3>{title}</h3><p>{text}</p></article>
          })}
        </div>
      </Container>
    </section>
  )
}

export function Product() {
  return (
    <section className="chapter" id="producto" tabIndex={-1}>
      <Container className="split">
        <div className="photo prototype">
          <img src={mould} alt="Prototipo en molde identificado en el laboratorio" loading="lazy" />
        </div>
        <div>
          <Reveal>
            <Eyebrow>El producto</Eyebrow>
            <h2>Un ladrillo que toma forma gracias al <em>micelio.</em></h2>
          </Reveal>
          <p className="prose">{product}</p>
          <dl className="specs">
            {specs.map(([key, value]) => <div key={key}>
              <dt>{key}</dt><dd>{key === 'Micelio' ? <i>{value}</i> : value}</dd>
            </div>)}
          </dl>
        </div>
      </Container>
    </section>
  )
}

export function Benefits() {
  return (
    <section id="beneficios" className="chapter sand" tabIndex={-1}>
      <Container>
        <Reveal>
          <Eyebrow>Beneficios</Eyebrow>
          <h2>Innovación biotecnológica para <em>nuevos espacios.</em></h2>
        </Reveal>
        <div className="columns">
          {benefits.map(([title, text], i) => {
            const Icon = [Recycle, Sprout, Building2, MapPin, FlaskConical, Wallet][i]
            return <article key={title}><Icon /><h3>{title}</h3><p>{text}</p></article>
          })}
        </div>
      </Container>
    </section>
  )
}

function ProcessStep({ index }: { index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 91%', 'start 64%'] })
  const y = useTransform(scrollYProgress, [0, 1], [24, 0])
  const opacity = useTransform(scrollYProgress, [0, .55, 1], [0, .72, 1])
  const [title, text] = steps[index]
  return (
    <motion.div ref={ref} className="step-body" style={reduced ? undefined : { opacity, y }}>
      <span className="number" aria-hidden>0{index + 1}</span>
      <div><h3>{title}</h3><p>{text}</p></div>
    </motion.div>
  )
}

export function Process() {
  const list = useRef<HTMLOListElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 56%', 'end 56%'] })
  const [currentStep, setCurrentStep] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', progress => {
    const el = list.current
    if (!el || reduced) return
    const position = progress * el.offsetHeight
    const index = Array.from(el.children).findLastIndex(step =>
      step instanceof HTMLElement && step.offsetTop <= position + 12)
    setCurrentStep(Math.max(0, index))
  })
  const zoom = useTransform(scrollYProgress, [0, 1], [1.05, 1])
  return (
    <section id="proceso" className="chapter" tabIndex={-1}>
      <Container>
        <Reveal>
          <Eyebrow>Proceso de elaboración</Eyebrow>
          <h2>De residuos agroindustriales a biomateriales en <em>seis pasos.</em></h2>
        </Reveal>
        <div className="split process">
          <figure className="photo batch">
            <motion.img src={lot} alt="Lote de ladrillos de micelio" loading="lazy"
              style={{ scale: reduced ? 1 : zoom }} />
            <figcaption>Lote de ladrillos</figcaption>
          </figure>
          <ol ref={list} className="timeline">
            {steps.map(([title], i) => (
              <li key={title} aria-current={!reduced && currentStep === i ? 'step' : undefined}>
                {i === 0 && <motion.span aria-hidden className="track" style={{ scaleY: reduced ? 1 : scrollYProgress }} />}
                <ProcessStep index={i} />
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  )
}

export function Validation() {
  return (
    <section className="chapter night" id="validacion" tabIndex={-1}>
      <Container>
        <div className="split">
          <div>
            <Reveal><Eyebrow light>Validación</Eyebrow>
              <h2>Estamos desarrollando el material del futuro, <em>paso a paso.</em></h2>
            </Reveal>
            <p className="prose">{validation}</p>
          </div>
          <ul className="studies">
            {studies.map(([title, text], i) => {
              const Icon = [Users, ClipboardCheck, Scale, Boxes][i]
              return <li key={title}><Icon /><div><h3>{title}</h3><p>{text}</p></div></li>
            })}
          </ul>
        </div>
        <div className="goals">
          <h3>Nuestra propuesta se alinea con los siguientes Objetivos de Desarrollo Sostenible.</h3>
          <ul>{goals.map(item => {
            const [id, title] = item.split(': ')
            return <li key={id}><strong>{id}</strong>{title}</li>
          })}</ul>
        </div>
      </Container>
    </section>
  )
}

export function Audience() {
  return (
    <section id="publico" className="chapter" tabIndex={-1}>
      <Container className="split">
        <div>
          <Eyebrow>Para quién es</Eyebrow>
          <h2>Desarrollamos nuevas alternativas para quienes <em>diseñan y construyen.</em></h2>
          <p className="prose">{audience}</p>
        </div>
        <ul className="groups">
          {groups.map(label => <li key={label}><CircleCheck size={20} />{label}</li>)}
        </ul>
      </Container>
    </section>
  )
}
