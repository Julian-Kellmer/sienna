// Datos del negocio que se repiten en metadata, sitemap y páginas.
// Mantenerlos en un solo lugar evita datos contradictorios (buscadores e IA
// desconfían de un sitio que dice dos cosas distintas).

export const SITE_URL = 'https://www.siennamodular.com.ar'

export const SITE_NAME = 'Sienna Modular'

export const PLAZO_FABRICACION = '60 a 90 días'
export const PLAZO_MONTAJE = 'unos 5 días'

// Proyectos realizados (cada cliente puede tener varios: casa, ampliación,
// módulos para un gimnasio, etc.). Usar este valor en todo el sitio para que
// buscadores e IA lean un solo dato.
export const PROYECTOS_REALIZADOS = 78
export const PROYECTOS_TEXTO = `${PROYECTOS_REALIZADOS} proyectos`

// Provincias con obras. ZONAS lista solo algunas; este es el total que se
// muestra en métricas, Nosotros y datos estructurados.
export const PROVINCIAS_CON_OBRAS = 5
export const PROVINCIAS_TEXTO = `más de ${PROVINCIAS_CON_OBRAS} provincias`

export const PRENSA = [
  {
    medio: 'Diario Río Negro',
    url: 'https://www.rionegro.com.ar/propiedades/empezaron-a-construir-casas-en-buenos-aires-y-hoy-las-trasladan-en-camion-a-la-patagonia-en-90-dias/',
  },
  {
    medio: 'Baires Post',
    url: 'https://bairespost.com/casas-modulares-en-la-patagonia-una-empresa-fabrica-viviendas-en-buenos-aires-y-las-instala-en-pocos-dias/',
  },
  {
    medio: 'Contexto Tucumán',
    url: 'https://www.contextotucuman.com/nota/427068/delivery-de-casas-las-casas-modulares-que-construyen-en-buenos-aires-y-a-los-90-dias-te-las-llevan-en-un-camion.html',
  },
  {
    medio: 'Identidad Correntina',
    url: 'https://www.identidadcorrentina.com.ar/noticia/44745_casas-modulares-cmo-son-y-cunto-cuestan-los-modelos-premium.htm',
  },
]

export const WHATSAPP_PHONE = '5491161182622'
export const CALENDLY_URL = 'https://calendly.com/siennamodular/30min'

export const SHOWROOM = {
  nombre: 'Showroom Sienna en Remeros Plaza',
  localidad: 'Tigre',
  provincia: 'Buenos Aires',
  horario: 'lunes a viernes de 10 a 18 h',
}

// localidades: deben existir en LOCALIDADES de utils/mapaArgentina.js para
// aparecer en el mapa de Zonas de entrega.
export const ZONAS = [
  {
    provincia: 'Río Negro',
    obras: [
      'Bariloche (sala VIP de Aeropuertos Argentina, Yakisugi Lodge)',
      'Dina Huapi',
    ],
    localidades: ['Bariloche', 'Dina Huapi'],
  },
  {
    provincia: 'Neuquén',
    obras: ['San Martín de los Andes'],
    localidades: ['San Martín de los Andes'],
  },
  {
    provincia: 'Buenos Aires',
    obras: ['Capilla del Señor'],
    localidades: ['Capilla del Señor'],
  },
  {
    provincia: 'Mendoza',
    obras: ['Luján de Cuyo (desarrollo turístico)'],
    localidades: ['Luján de Cuyo'],
  },
]
