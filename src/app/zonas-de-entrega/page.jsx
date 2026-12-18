import ContactButton from '../components/Reusables/ContactButton'
import MapaObras from '../sections/MapaObras'
import {
  PLAZO_FABRICACION,
  PLAZO_MONTAJE,
  PROYECTOS_TEXTO,
  ZONAS,
} from '../utils/site'

export const metadata = {
  title: 'Zonas de entrega de casas modulares',
  description:
    'Sienna Modular fabrica en planta propia e instala casas modulares en todo el país. Obras en Bariloche, Dina Huapi, San Martín de los Andes, Capilla del Señor y Luján de Cuyo.',
  alternates: { canonical: '/zonas-de-entrega' },
}

export default function ZonasDeEntrega() {
  // Todas las localidades con obras, en una oración (buscadores e IA la leen
  // aunque el mapa muestre una zona por vez).
  const localidades = ZONAS.flatMap((z) => z.localidades)
  const listaLocalidades = `${localidades.slice(0, -1).join(', ')} y ${localidades.at(-1)}`

  return (
    <main className='bg-secondary pt-32'>
      {/* Mismo margen que el mapa: columna 2 de la grilla en desktop */}
      <div className='layout-wrap layout-grid pb-16'>
        <header className='col-span-full md:col-start-2 md:col-span-8 flex flex-col gap-6'>
          <h1 className='tracking-tighter leading-none text-mobile-title sm:text-tablet-title lg:text-[3em] font-bold text-primary'>
            Zonas de entrega de casas modulares Sienna
          </h1>
          <p className='font-Gotham-light text-lg text-primary/80 leading-relaxed'>
            Fabricamos en planta propia y llevamos las casas en camión a todo el
            país. La fabricación lleva de {PLAZO_FABRICACION} y el montaje en el
            terreno, {PLAZO_MONTAJE}. Llevamos {PROYECTOS_TEXTO}, con casas en{' '}
            {listaLocalidades}, entre otras localidades.
          </p>
        </header>
      </div>

      <MapaObras>
        {/* Cierre: caja clara dentro del fondo oscuro, mismo estilo que el
            cierre de la comparación en la home */}
        <div className='bg-secondary flex flex-col items-center gap-5 text-center px-6 py-12 md:p-16'>
          <h2 className='font-medium text-[26px] leading-8 md:text-4xl md:leading-[44px] tracking-[-0.01em] text-strong'>
            ¿Tu terreno está en{' '}
            <span className='text-primary/50'>otra provincia</span>?
          </h2>
          <p className='font-Gotham-light text-base leading-[26px] text-primary/80 max-w-[560px]'>
            Escribinos con la ubicación del terreno y te decimos cómo llegamos y
            cuánto suma la logística.
          </p>
          <div className='flex flex-wrap items-center justify-center gap-4'>
            <ContactButton variant='relleno' calendly text='Agendar reunión' />
            <ContactButton
              text='Escribinos'
              light={false}
              calendly={false}
              message='Hola, quiero consultar por una casa SIENNA para un terreno en otra provincia.'
            />
          </div>
        </div>
      </MapaObras>
    </main>
  )
}
