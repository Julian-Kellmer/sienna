// Captura de origen de cada visita, para atribuir leads a un canal
// (IA, Google, redes, etc.). Guarda el primer y el último contacto en
// localStorage. Todo está envuelto en try/catch: si el navegador bloquea el
// almacenamiento, el sitio funciona igual y el lead queda como "web".

const STORAGE_KEY = 'sienna_attribution'
const UTM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
]

// Dominio del referrer -> canal. Se revisa en orden.
const REFERRER_CHANNELS = [
  [/chatgpt\.com|chat\.openai\.com/, 'chatgpt'],
  [/perplexity\.ai/, 'perplexity'],
  [/gemini\.google\.com|bard\.google\.com/, 'gemini'],
  [/claude\.ai/, 'claude'],
  [/copilot\.microsoft\.com/, 'copilot'],
  [/(^|\.)google\./, 'google'],
  [/(^|\.)bing\.com/, 'bing'],
  [/instagram\.com/, 'instagram'],
  [/facebook\.com|fb\.com|m\.me/, 'facebook'],
  [/tiktok\.com/, 'tiktok'],
  [/linkedin\.com|lnkd\.in/, 'linkedin'],
  [/linktr\.ee/, 'linktree'],
]

const AI_CHANNELS = ['chatgpt', 'perplexity', 'gemini', 'claude', 'copilot']

const hostOf = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return ''
  }
}

// utm_medium que indican un anuncio pago. fbclid solo no alcanza: Facebook e
// Instagram lo agregan también a los links orgánicos.
const PAID_MEDIUM = /^(cpc|ppc|paid|paid[-_]?social|paidsocial|ads?|display|sem)$/i

export const channelFromTouch = (touch) => {
  if (!touch) return 'web'
  const source = (touch.utm_source || '').toLowerCase()
  if (touch.gclid) return 'pauta-google'
  if (PAID_MEDIUM.test(touch.utm_medium || '')) {
    if (/google|bing|adwords/.test(source)) return 'pauta-google'
    if (/facebook|instagram|meta|^fb$|^ig$/.test(source)) return 'pauta-meta'
    return 'pauta-otra'
  }
  if (source) {
    const match = REFERRER_CHANNELS.find(([re]) => re.test(source))
    return match ? match[1] : source.replace(/[^a-z0-9_-]/g, '').slice(0, 24)
  }
  if (touch.fbclid) return 'facebook'
  const host = hostOf(touch.referrer)
  if (!host || host.endsWith('siennamodular.com.ar')) return 'directo'
  const match = REFERRER_CHANNELS.find(([re]) => re.test(host))
  return match ? match[1] : host
}

export const isAiChannel = (channel) => AI_CHANNELS.includes(channel)

const readStore = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const writeStore = (value) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
  } catch {
    // Sin almacenamiento disponible: no se guarda, el sitio sigue igual.
  }
}

// Se llama una vez por carga de página.
export const captureAttribution = () => {
  if (typeof window === 'undefined') return
  const params = new URLSearchParams(window.location.search)
  const touch = {
    landing: window.location.pathname,
    referrer: document.referrer || '',
    at: new Date().toISOString(),
  }
  UTM_KEYS.forEach((k) => {
    const v = params.get(k)
    if (v) touch[k] = v
  })
  if (params.get('gclid')) touch.gclid = params.get('gclid')
  if (params.get('fbclid')) touch.fbclid = params.get('fbclid')

  const referrerHost = hostOf(touch.referrer)
  const isInternal = referrerHost.endsWith('siennamodular.com.ar')
  const hasCampaign = UTM_KEYS.some((k) => touch[k]) || touch.gclid || touch.fbclid

  const stored = readStore()
  // Una navegación interna no es un contacto nuevo.
  if (stored && isInternal && !hasCampaign) return

  writeStore({ first: stored?.first || touch, last: touch })
}

export const getAttribution = () => {
  if (typeof window === 'undefined') return null
  return readStore()
}

// Código corto que viaja en el mensaje de WhatsApp para saber de dónde vino
// el lead, por ejemplo "WEB-CHATGPT". Usa el primer contacto: el canal que
// trajo a la persona por primera vez.
export const leadRef = () => {
  const data = getAttribution()
  const channel = channelFromTouch(data?.first || data?.last)
  return `WEB-${channel.toUpperCase()}`
}

// Parámetros UTM para pasarle a Calendly, que los guarda en cada reunión.
export const calendlyUtm = () => {
  const data = getAttribution()
  const touch = data?.first || data?.last
  return {
    utmSource: touch?.utm_source || channelFromTouch(touch),
    utmMedium: touch?.utm_medium || 'web',
    utmCampaign: touch?.utm_campaign || '',
    utmContent: touch?.landing || '',
  }
}

// Opciones de "¿Cómo nos conociste?". Lo que elige la persona viaja en el
// mensaje de WhatsApp y cuenta como origen declarado.
export const ORIGENES = [
  'Google',
  'ChatGPT u otra IA',
  'Instagram',
  'TikTok',
  'Prensa',
  'Recomendación',
  'Otro',
]
const ORIGEN_KEY = 'sienna_origen'
const SIN_RESPUESTA = '__sin_respuesta__'

export const getOrigen = () => {
  try {
    return window.localStorage.getItem(ORIGEN_KEY)
  } catch {
    return null
  }
}

const setOrigen = (valor) => {
  try {
    window.localStorage.setItem(ORIGEN_KEY, valor)
  } catch {
    // Sin almacenamiento: se vuelve a preguntar la próxima vez.
  }
}

export const whatsappUrl = (phone, message, origen) => {
  const declarado = origen && origen !== SIN_RESPUESTA ? ` · Nos conoció por: ${origen}` : ''
  const text = `${message}\n\nRef: ${leadRef()}${declarado}`
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
}

// Abre WhatsApp. Si la persona todavía no dijo cómo nos conoció, primero
// muestra la pregunta (OrigenModal); si ya respondió, va directo.
export const openWhatsApp = (phone, message) => {
  const origen = getOrigen()
  if (origen || typeof window === 'undefined' || !window.__siennaOrigenModal) {
    window.open(whatsappUrl(phone, message, origen), '_blank')
    return
  }
  window.dispatchEvent(new CustomEvent('sienna:origen', { detail: { phone, message } }))
}

// La llama OrigenModal cuando la persona elige (o saltea) la respuesta.
export const elegirOrigen = (phone, message, origen) => {
  setOrigen(origen || SIN_RESPUESTA)
  window.open(whatsappUrl(phone, message, origen), '_blank')
}
