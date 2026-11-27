import { SITE_URL } from './utils/site'

// Se permite a todos los crawlers, incluidos los de buscadores con IA
// (OAI-SearchBot, PerplexityBot, Claude-SearchBot). Bloquearlos saca al sitio
// de las respuestas de ChatGPT, Perplexity y Claude.
export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
