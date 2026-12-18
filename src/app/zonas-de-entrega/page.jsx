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

      <MapaObras />

      <div className='layout-wrap layout-grid py-16 md:py-24'>
        <section className='col-span-full md:col-start-2 md:col-span-8 flex flex-col gap-4'>
          <h2 className='text-2xl md:text-3xl font-bold text-primary'>
            ¿Tu terreno está en otra provincia?
          </h2>
          <p className='font-Gotham-light text-primary/80 leading-relaxed'>
            Escribinos con la ubicación del terreno y te decimos cómo llegamos y
            cuánto suma la logística.
          </p>
          <div className='flex flex-wrap gap-4 mt-2'>
            <ContactButton text='Contactanos' light={false} calendly={false} />
            <ContactButton
              text='Agendar reunión'
              light={false}
              calendly={true}
            />
          </div>
        </section>
      </div>
    </main>
  )
}
