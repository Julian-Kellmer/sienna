// Datos del negocio que se repiten en metadata, sitemap y páginas.
// Mantenerlos en un solo lugar evita datos contradictorios (buscadores e IA
// desconfían de un sitio que dice dos cosas distintas).

export const SITE_URL = 'https://www.siennamodular.com.ar'

export const SITE_NAME = 'Sienna Modular'

export const PLAZO_FABRICACION = '60 a 90 días'
export const PLAZO_MONTAJE = 'unos 5 días'

export const WHATSAPP_PHONE = '5491161182622'
export const CALENDLY_URL = 'https://calendly.com/siennamodular/30min'

export const SHOWROOM = {
  nombre: 'Showroom Sienna en Remeros Plaza',
  localidad: 'Tigre',
  provincia: 'Buenos Aires',
  horario: 'lunes a viernes de 10 a 18 h',
}

export const ZONAS = [
  {
    provincia: 'Río Negro',
    obras: ['Bariloche (sala VIP de Aeropuertos Argentina, Yakisugi Lodge)', 'Dina Huapi'],
  },
  { provincia: 'Neuquén', obras: ['San Martín de los Andes'] },
  { provincia: 'Buenos Aires', obras: ['Capilla del Señor'] },
  { provincia: 'Mendoza', obras: ['Luján de Cuyo (desarrollo turístico)'] },
]
