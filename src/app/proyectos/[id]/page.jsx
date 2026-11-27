import ProyectoIndividual from './ProyectoIndividual'
import proyectos from '../../mockdata/proyectos'
import { PLAZO_FABRICACION } from '../../utils/site'

export async function generateStaticParams() {
  return proyectos.map((p) => ({ id: p.id }))
}

const esCasa = (p) => p.segmento === 'casa' || p.categoria === 'Casa'

const titulo = (p) => {
  const tipo = esCasa(p) ? 'Casa modular' : 'Proyecto modular'
  const partes = [`${tipo} ${p.nombre}`]
  if (p.m2) partes.push(`${p.m2} m²`)
  if (p.ambientes) partes.push(`${p.ambientes} ambientes`)
  return partes.join(' – ')
}

const descripcion = (p) => {
  const datos = []
  if (p.m2) datos.push(`${p.m2} m²`)
  if (p.modulos) datos.push(`${p.modulos} módulos`)
  if (p.ambientes) datos.push(`${p.ambientes} ambientes`)
  if (p.baños) datos.push(`${p.baños} ${p.baños === 1 ? 'baño' : 'baños'}`)
  const detalle = datos.length ? `: ${datos.join(', ')}` : ''
  const tipo = esCasa(p)
    ? 'casa modular diseñada y fabricada'
    : 'proyecto modular diseñado y fabricado'
  return `Modelo ${p.nombre}: ${tipo} por Sienna Modular${detalle}. Fabricación en ${PLAZO_FABRICACION} e instalación en todo el país.`
}

export async function generateMetadata({ params }) {
  const { id } = await params
  const proyecto = proyectos.find((p) => p.id === id)
  if (!proyecto) return { title: 'Proyecto no encontrado' }

  return {
    title: titulo(proyecto),
    description: descripcion(proyecto),
    alternates: { canonical: `/proyectos/${proyecto.id}` },
    openGraph: {
      title: titulo(proyecto),
      description: descripcion(proyecto),
      url: `/proyectos/${proyecto.id}`,
    },
  }
}

export default async function Page({ params }) {
  const { id } = await params
  const proyecto = proyectos.find((p) => p.id === id)

  if (!proyecto) return <div>Proyecto no encontrado</div>

  return <ProyectoIndividual proyecto={proyecto} />
}
