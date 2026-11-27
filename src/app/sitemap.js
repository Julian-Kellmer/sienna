import proyectos from './mockdata/proyectos'
import { SITE_URL } from './utils/site'

export default function sitemap() {
  const paginas = [
    { url: `${SITE_URL}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/nosotros`, changeFrequency: 'monthly', priority: 0.8 },
    {
      url: `${SITE_URL}/zonas-de-entrega`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ]

  const fichas = proyectos.map((p) => ({
    url: `${SITE_URL}/proyectos/${p.id}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  return [...paginas, ...fichas]
}
