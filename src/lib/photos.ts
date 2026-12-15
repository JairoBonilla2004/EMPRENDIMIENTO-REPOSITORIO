import block from '../assets/ladrillo_portada.jpg'
import mould from '../assets/prototipo-molde.jpeg'
import batch from '../assets/lote-replicas.jpeg'

// Resolve local additions at build time, without a broken URL on an older clone.
const sources = import.meta.glob<string>([
  '/src/**/{portada,bloque_final}.jpeg',
  '/{portada,bloque_final}.jpeg',
  '/assets/**/{portada,bloque_final}.jpeg',
], { eager: true, query: '?url', import: 'default' })

function photo(name: string) {
  return Object.entries(sources).find(([path]) => path.endsWith('/' + name))?.[1]
}

export const cover = photo('portada.jpeg')
export const lot = photo('bloque_final.jpeg') ?? batch
export { block, mould }
