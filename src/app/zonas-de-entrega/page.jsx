import ContactButton from '../components/Reusables/ContactButton'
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
  return (
    <main className='bg-secondary pt-32 pb-24'>
      <div className='layout-wrap flex flex-col gap-16'>
        <header className='flex flex-col gap-6 max-w-3xl'>
          <h1 className='tracking-tighter leading-none text-mobile-title sm:text-tablet-title lg:text-[3em] font-bold text-primary'>
            Zonas de entrega de casas modulares Sienna
          </h1>
          <p className='font-Gotham-light text-lg text-primary/80 leading-relaxed'>
            Fabricamos en planta propia y llevamos las casas en camión a todo el
            país. La fabricación lleva de {PLAZO_FABRICACION} y el montaje en el
            terreno, {PLAZO_MONTAJE}.
          </p>
        </header>

        <section className='flex flex-col gap-6'>
          <h2 className='text-2xl md:text-3xl font-bold text-primary'>
            Dónde ya instalamos casas
          </h2>
          <p className='font-Gotham-light text-primary/80 leading-relaxed max-w-3xl'>
            Llevamos {PROYECTOS_TEXTO}. Estas son algunas de las zonas donde ya
            hay casas Sienna:
          </p>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            {ZONAS.map((zona) => (
              <div
                key={zona.provincia}
                className='border border-dashed border-primary/40 p-6 flex flex-col gap-2'>
                <h3 className='text-lg font-bold text-primary'>
                  {zona.provincia}
                </h3>
                <ul className='font-Gotham-light text-primary/80 leading-relaxed list-disc pl-5'>
                  {zona.obras.map((obra) => (
                    <li key={obra}>{obra}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className='flex flex-col gap-4 max-w-3xl'>
          <h2 className='text-2xl md:text-3xl font-bold text-primary'>
            ¿Tu terreno está en otra provincia?
          </h2>
          <p className='font-Gotham-light text-primary/80 leading-relaxed'>
            Escribinos con la ubicación del terreno y te decimos cómo llegamos y
            cuánto suma la logística.
          </p>
          <div className='flex flex-wrap gap-4 mt-2'>
            <ContactButton
              text='Contactanos'
              light={false}
              calendly={false}
            />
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
