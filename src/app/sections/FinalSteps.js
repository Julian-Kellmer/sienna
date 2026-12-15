import React from 'react'
import GlassCard from '../components/GlassCard'
import { EncabezadoSeccion } from '../components/Plano'

const pasos = [
  {
    numero: '01',
    titulo: 'Reunión inicial',
    descripcion:
      'Nos reunimos para conocer en profundidad tu idea de proyecto. Escuchamos tus necesidades, compartimos referencias y definimos juntos el alcance.',
    foto: '/lastSteps/1.jpg',
  },
  {
    numero: '02',
    titulo: 'Seña inicial del 5%',
    descripcion:
      'Con una seña del 5%, comenzamos a trabajar en el proyecto con nuestro equipo de arquitectos. (Incluye diseño personalizado, asesoramiento técnico y definición de materiales)',
    foto: '/images/background.jpg',
    video: '/lastSteps/4.mp4',
  },
  {
    numero: '03',
    titulo: 'Entrega del proyecto de arquitectura',
    descripcion:
      'Te presentamos el proyecto completo: planos, distribución, visuales y elección de terminaciones. Listo para validar y avanzar.',
    foto: '/images/background.jpg',
    video: '/lastSteps/3.mp4',
  },
  {
    numero: '04',
    titulo: 'Firma del contrato y conexión con fábrica',
    descripcion:
      'Una vez aprobado el proyecto, firmamos el contrato y comenzamos la producción en planta. Se completa el anticipo hasta el 50% con un nuevo pago del 45%.',
    foto: '/lastSteps/2.jpg',
  },
  {
    numero: '05',
    titulo: 'Control de avance de obra',
    descripcion:
      'A los 45 días del inicio en fábrica, realizás el segundo pago del 40%. Podés seguir el avance con fotos, visitas o video.',
    foto: '/lastSteps/5.jpg',
  },
  {
    numero: '06',
    titulo: 'Finalización y entrega',
    descripcion:
      'Finalizamos la obra en planta y coordinamos la entrega. Se abona el 10% restante contra entrega. Tiempo total desde el inicio en fábrica: entre 60 y 90 días',
    foto: '/images/background.jpg',
    video: '/lastSteps/66.mp4',
  },
  {
    numero: '07',
    titulo: 'Transporte e instalación',
    descripcion:
      'Transportamos e instalamos en destino. Coordinamos transporte, grúa y conexión final.',
    foto: '/lastSteps/7png.png',
  },
]

const FinalSteps = () => {
  return (
    <section id='pasos' className='bg-secondary layout-wrap py-16 md:py-24'>
      <div className='layout-grid'>
        <div className='col-span-full md:col-start-2 md:col-span-10 flex flex-col gap-12 md:gap-16'>
          {/* Título (Figma: Propuesta · Home v2 › Proceso) */}
          <EncabezadoSeccion
            volanta='Cómo trabajamos'
            titulo={
              <>
                Un proceso claro para <br className='hidden md:block' />
                desarrollar tu proyecto.
              </>
            }
            descripcion='Siete pasos, desde la primera reunión hasta la entrega llave en mano. Sabés en cada momento qué sigue y cuánto pagás.'
          />

          <div className='flex flex-col gap-6'>
            {/* Primera fila: pasos 1-4 */}
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
              {pasos.slice(0, 4).map((paso) => (
                <div key={paso.numero} className='w-full'>
                  <GlassCard {...paso} />
                </div>
              ))}
            </div>

            {/* Segunda fila: pasos 5-7 + cierre */}
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
              {pasos.slice(4, 7).map((paso) => (
                <div key={paso.numero} className='w-full'>
                  <GlassCard {...paso} />
                </div>
              ))}

              <div className='w-full flex items-center px-0 py-8 md:px-8'>
                <p className='font-medium text-[26px] leading-8 md:text-4xl md:leading-[44px] tracking-[-0.01em] text-primary'>
                  Con entrega llave en mano, tu proyecto está listo para habitar
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FinalSteps
