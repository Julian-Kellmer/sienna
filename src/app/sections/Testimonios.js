import React from 'react'
import testimonios from '../mockdata/testimonios'
import {
  DivisorPlano,
  EncabezadoSeccion,
  MarcaPlano,
} from '../components/Plano'

// Testimonios de clientes (Figma: Propuesta · Home v2 › Testimonios).
// Solo citas reales aprobadas por el cliente: sin datos, no se muestra.

const Testimonios = () => {
  if (!testimonios.length) return null

  return (
    <section id='testimonios' className='layout-wrap py-16 md:py-24'>
      <div className='layout-grid'>
        <div className='col-span-full md:col-start-2 md:col-span-10 flex flex-col gap-12 md:gap-16'>
          <EncabezadoSeccion
            volanta='Testimonios'
            titulo={
              <>
                Lo que dicen quienes ya <br className='hidden md:block' />
                viven en una casa SIENNA.
              </>
            }
            descripcion='Clientes que ya construyeron con nosotros cuentan cómo fue el proceso, de la primera reunión a la entrega.'
          />

          <div className='flex flex-col'>
            <DivisorPlano />
            <div className='flex flex-col md:flex-row md:py-8'>
              {testimonios.map((t, i) => (
                <React.Fragment key={t.nombre}>
                  {i > 0 && (
                    <>
                      <DivisorPlano
                        vertical
                        marca='circulo'
                        className='hidden md:flex'
                      />
                      <DivisorPlano className='md:hidden' />
                    </>
                  )}
                  <figure className='flex-1 flex flex-col justify-between gap-8 py-8 md:py-2 md:px-8 md:min-h-[320px]'>
                    <blockquote className='flex flex-col gap-4'>
                      <MarcaPlano tipo='circulo' />
                      <p className='font-Gotham-light text-base leading-[26px] text-primary'>
                        “{t.cita}”
                      </p>
                    </blockquote>
                    <figcaption className='flex flex-col gap-1 font-book text-sm leading-5'>
                      <span className='text-strong'>{t.nombre}</span>
                      {t.detalle && (
                        <span className='text-primary/50'>{t.detalle}</span>
                      )}
                    </figcaption>
                  </figure>
                </React.Fragment>
              ))}
            </div>
            <DivisorPlano />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonios
