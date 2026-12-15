// Medición mínima para validar hipótesis H1/H4/H6 (clics, registros, solicitudes de muestra).
// Los eventos son locales. Si defines VITE_FORM_ENDPOINT
// (p. ej. Formspree, Google Apps Script o Web3Forms) los registros se envían allí.

export type Lead = {
  nombre: string
  correo: string
  perfil: string
  empresa?: string
  interes: string
  mensaje?: string
}

const EVENTS_KEY = 'micobloque:events'
const LEADS_KEY = 'micobloque:leads'

function push<T>(key: string, item: T) {
  try {
    const list = JSON.parse(localStorage.getItem(key) ?? '[]') as T[]
    list.push(item)
    localStorage.setItem(key, JSON.stringify(list))
    return true
  } catch {
    return false
  }
}

export function track(event: string, detail?: Record<string, string>) {
  push(EVENTS_KEY, { event, detail, at: new Date().toISOString() })
}

export async function submitLead(lead: Lead): Promise<'local' | 'ok'> {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT?.trim()
  if (!endpoint) {
    if (!push(LEADS_KEY, { ...lead, at: new Date().toISOString() })) {
      throw new Error('No se pudo guardar el registro de prueba')
    }
    track('lead_local', { perfil: lead.perfil, interes: lead.interes })
    return 'local'
  }
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(lead),
  })
  if (!res.ok) throw new Error('No se pudo enviar el formulario')
  track('lead_enviado', { perfil: lead.perfil, interes: lead.interes })
  return 'ok'
}
