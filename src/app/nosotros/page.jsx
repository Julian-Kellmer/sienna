import ContactButton from '../components/Reusables/ContactButton'
import {
  PLAZO_FABRICACION,
  PLAZO_MONTAJE,
  PRENSA,
  PROVINCIAS_CON_OBRAS,
  PROVINCIAS_TEXTO,
  PROYECTOS_REALIZADOS,
  PROYECTOS_TEXTO,
  SHOWROOM,
} from '../utils/site'

export const metadata = {
  title: 'Nosotros: quiénes somos y cómo trabajamos',
  description: `Sienna Modular diseña, fabrica e instala casas modulares premium en Argentina: ${PROYECTOS_TEXTO} en ${PROVINCIAS_TEXTO}. Fabricación en ${PLAZO_FABRICACION}, montaje en ${PLAZO_MONTAJE} y precio cerrado desde la firma. Showroom en ${SHOWROOM.localidad}.`,
  alternates: { canonical: '/nosotros' },
}

const numeros = [
  { valor: PROYECTOS_REALIZADOS, texto: 'proyectos realizados' },
  { valor: '40', texto: 'personas en el equipo' },
  { valor: '2021', texto: 'año en que empezamos' },
  { valor: `+${PROVINCIAS_CON_OBRAS}`, texto: 'provincias con obras' },
]

const comoTrabajamos = [
  {
    titulo: 'Fabricación en planta propia',
    texto: `Cada casa se fabrica en módulos de 12 a 14 metros de largo, en ${PLAZO_FABRICACION} desde el inicio en fábrica.`,
  },
  {
    titulo: 'Montaje en obra',
    texto: `Los módulos viajan en camión hasta el terreno y el montaje lleva ${PLAZO_MONTAJE}.`,
  },
  {
    titulo: 'Precio cerrado',
    texto: 'El precio queda fijo desde la firma del contrato.',
  },
  {
    titulo: 'Forma de pago',
    texto:
      '5% de seña, 45% a la firma, 40% a los 45 días de fabricación y 10% contra entrega.',
  },
]

export default function Nosotros() {
  return (
    <main className='bg-secondary pt-32 pb-24'>
      <div className='layout-wrap flex flex-col gap-16'>
        <header className='flex flex-col gap-6 max-w-3xl'>
          <h1 className='tracking-tighter leading-none text-mobile-title sm:text-tablet-title lg:text-[3em] font-bold text-primary'>
            Sienna Modular: casas modulares premium fabricadas en Argentina
          </h1>
          <p className='font-Gotham-light text-lg text-primary/80 leading-relaxed'>
            Diseñamos, fabricamos e instalamos casas modulares premium.
            Producimos en planta propia y llevamos cada casa terminada hasta el
            terreno, en cualquier provincia.
          </p>
        </header>

        <section className='flex flex-col gap-4 max-w-3xl'>
          <h2 className='text-2xl md:text-3xl font-bold text-primary'>
            Quiénes somos
          </h2>
          <p className='font-Gotham-light text-primary/80 leading-relaxed'>
            Sienna nació entre fines de 2021 y principios de 2022, fundada por
            Manuel Chomer y Juan Manuel Angelillo. Hoy somos un equipo de unas
            40 personas entre diseño, fabricación y obra, y llevamos{' '}
            {PROYECTOS_TEXTO}.
          </p>
        </section>

        <section className='flex flex-col gap-6'>
          <h2 className='text-2xl md:text-3xl font-bold text-primary'>
            Sienna en números
          </h2>
          <dl className='grid grid-cols-2 md:grid-cols-4 gap-6'>
            {numeros.map((n) => (
              <div
                key={n.texto}
                className='border border-dashed border-primary/40 p-6 flex flex-col gap-1'>
                <dt className='sr-only'>{n.texto}</dt>
                <dd className='text-4xl font-bold text-primary'>{n.valor}</dd>
                <dd className='font-Gotham-light text-primary/80'>{n.texto}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className='flex flex-col gap-6'>
          <h2 className='text-2xl md:text-3xl font-bold text-primary'>
            Cómo trabajamos
          </h2>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            {comoTrabajamos.map((item) => (
              <div
                key={item.titulo}
                className='border border-dashed border-primary/40 p-6 flex flex-col gap-2'>
                <h3 className='text-lg font-bold text-primary'>
                  {item.titulo}
                </h3>
                <p className='font-Gotham-light text-primary/80 leading-relaxed'>
                  {item.texto}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className='flex flex-col gap-4 max-w-3xl'>
          <h2 className='text-2xl md:text-3xl font-bold text-primary'>
            Clientes y prensa
          </h2>
          <p className='font-Gotham-light text-primary/80 leading-relaxed'>
            Entre nuestras obras están la sala VIP de Aeropuertos Argentina y el
            Yakisugi Lodge, en Bariloche. Nuestro trabajo salió en:
          </p>
          <ul className='font-Gotham-light text-primary/80 leading-relaxed list-disc pl-5'>
            {PRENSA.map((nota) => (
              <li key={nota.medio}>
                <a
                  href={nota.url}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='underline hover:text-primary'>
                  {nota.medio}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className='flex flex-col gap-4 max-w-3xl'>
          <h2 className='text-2xl md:text-3xl font-bold text-primary'>
            Showroom
          </h2>
          <p className='font-Gotham-light text-primary/80 leading-relaxed'>
            Podés visitarnos en el {SHOWROOM.nombre}, en {SHOWROOM.localidad},
            provincia de {SHOWROOM.provincia}, de {SHOWROOM.horario}.
          </p>
          <div className='flex flex-wrap gap-4 mt-2'>
            <ContactButton
              text='Agendar reunión'
              light={false}
              calendly={true}
            />
            <ContactButton
              text='Contactanos'
              light={false}
              calendly={false}
            />
          </div>
        </section>
      </div>
    </main>
  )
}
