import { ArrowLeftRight, ArrowRight, FlaskConical, Leaf, MapPin } from 'lucide-react'
import { useRef, useState, type PointerEvent } from 'react'
import { hero, traits } from '../content'
import { block, cover } from '../lib/photos'
import { track } from '../lib/track'
import { Container } from './ui'

const icons = [Leaf, FlaskConical, MapPin]

function moveLight({ currentTarget, nativeEvent }: PointerEvent<HTMLButtonElement>) {
  // All children ignore pointer events so offsets stay relative to the photo.
  const { offsetX, offsetY } = nativeEvent
  currentTarget.style.setProperty('--light-x', offsetX + 'px')
  currentTarget.style.setProperty('--light-y', offsetY + 'px')
  currentTarget.dataset.lit = 'true'
}

function hideLight({ currentTarget }: PointerEvent<HTMLButtonElement>) {
  delete currentTarget.dataset.lit
}

function Showcase() {
  const [reversed, setReversed] = useState(false)
  const touch = useRef<{ x: number; y: number; dragged: boolean } | null>(null)
  function followPointer(e: PointerEvent<HTMLButtonElement>) {
    const start = touch.current
    if (start && Math.hypot(e.clientX - start.x, e.clientY - start.y) > 10) start.dragged = true
    moveLight(e)
  }
  const interior = 'Visualización conceptual del interior'
  const prototype = 'Prototipo en molde'
  if (!cover) return (
    <figure className="showcase photo">
      <img className="brick" src={block} alt={prototype} />
    </figure>
  )
  return (
    <button type="button" className="showcase photo" data-reversed={reversed}
      aria-label={reversed ? 'Mostrar el interior conceptual' : 'Mostrar el prototipo de ladrillo'}
      onPointerEnter={moveLight} onPointerMove={followPointer}
      onPointerDown={e => {
        touch.current = e.pointerType === 'touch' ? { x: e.clientX, y: e.clientY, dragged: false } : null
      }}
      onPointerLeave={hideLight} onPointerCancel={hideLight}
      onPointerUp={e => { if (e.pointerType === 'touch') hideLight(e) }}
      onClick={e => {
        if (e.detail && touch.current?.dragged) return
        setReversed(!reversed)
        track('vista_producto', { vista: reversed ? 'Interiores' : 'Material' })
      }}>
      <img src={cover} alt="Interior conceptual con bloques de micelio" fetchPriority="high" />
      <img className="brick" src={block} alt="Ladrillo de micelio en su molde" />
      <span className="view-caption" aria-hidden>
        {reversed ? prototype : interior}
        <ArrowLeftRight size={19} strokeWidth={1.6} />
      </span>
    </button>
  )
}

export function Hero() {
  return (
    <section id="inicio" tabIndex={-1}>
      <Container className="intro">
        <div className="intro-heading">
          <p className="location">Piloto abierto · Quito y Valle de los Chillos</p>
          <h1>Construimos el futuro <em>cultivando</em> nuevos materiales.</h1>
        </div>
        <Showcase />
        <div className="intro-detail">
          <p>{hero}</p>
          <div className="actions">
            <a className="pill clay" href="#contacto" onClick={() => track('cta_click', { lugar: 'hero_muestra' })}>
              Solicitar muestra piloto <ArrowRight size={18} />
            </a>
            <a className="details-link" href="#producto" onClick={() => track('cta_click', { lugar: 'hero_conocer' })}>
              Conocer el producto
            </a>
          </div>
        </div>
        <div className="facts">
          {traits.map((text, i) => {
            const Icon = icons[i]
            return <div key={text}><Icon size={25} strokeWidth={1.6}/><span>{text}</span></div>
          })}
          <div className="price"><span>Precio objetivo del piloto</span><strong>USD 1,80 <small>/ unidad</small></strong></div>
        </div>
      </Container>
    </section>
  )
}
