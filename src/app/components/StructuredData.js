import {
  CALENDLY_URL,
  PLAZO_FABRICACION,
  PROVINCIAS_TEXTO,
  PROYECTOS_TEXTO,
  SHOWROOM,
  SITE_NAME,
  SITE_URL,
  ZONAS,
} from '../utils/site'

// Identidad de Sienna en schema.org (JSON-LD), en todas las páginas.
// Solo datos que también están visibles en el sitio.
const data = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'HomeAndConstructionBusiness'],
      '@id': `${SITE_URL}/#organizacion`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/LogoConFondo.svg`,
      description: `Sienna Modular diseña, fabrica e instala casas modulares premium en Argentina, con ${PROYECTOS_TEXTO} en ${PROVINCIAS_TEXTO}. Fabricación en ${PLAZO_FABRICACION} y precio cerrado desde la firma.`,
      email: 'info@siennamodular.com.ar',
      telephone: '+54 9 11 6118-2622',
      founder: [
        { '@type': 'Person', name: 'Manuel Chomer' },
        { '@type': 'Person', name: 'Juan Manuel Angelillo' },
      ],
      address: {
        '@type': 'PostalAddress',
        addressLocality: SHOWROOM.localidad,
        addressRegion: SHOWROOM.provincia,
        addressCountry: 'AR',
      },
      areaServed: [
        { '@type': 'Country', name: 'Argentina' },
        ...ZONAS.map((z) => ({ '@type': 'State', name: z.provincia })),
      ],
      openingHours: 'Mo-Fr 10:00-18:00',
      sameAs: [
        'https://www.instagram.com/siennamodular/',
        'https://linktr.ee/siennamodular',
        CALENDLY_URL,
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#web`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: 'es-AR',
      publisher: { '@id': `${SITE_URL}/#organizacion` },
    },
  ],
}

export default function StructuredData() {
  return (
    <script
      type='application/ld+json'
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
