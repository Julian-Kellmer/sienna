import React from 'react'
import comparacion from '../mockdata/comparacion'
import ContactButton from '../components/Reusables/ContactButton'
import { EncabezadoSeccion, MarcaPlano } from '../components/Plano'

// Tradicional vs. modular (Figma: Propuesta · Home v2 › Tradicional vs. modular).
// En móvil el criterio pasa arriba y las dos columnas quedan lado a lado.

const celda =
  'flex items-center gap-2 md:gap-3 px-3 md:px-6 py-4 md:py-5 border-b border-dashed'
// Crema con un velo gris al 30% (#3c3c43), como en Figma.
const celdaSienna = `${celda} bg-[#afadaa] border-black/10`
const celdaTradicional = `${celda} border-white/60`
const textoCelda =
  'font-Gotham-light text-sm leading-5 md:text-base md:leading-[26px]'

const esquinas = [
  'top-3 left-3 md:top-4 md:left-4',
  'top-3 right-3 md:top-4 md:right-4',
  'bottom-3 left-3 md:bottom-4 md:left-4',
  'bottom-3 right-3 md:bottom-4 md:right-4',
]

const Comparacion = () => {
  return (
    <section id='comparacion' className='layout-wrap py-16 md:py-24'>
      <div className='layout-grid'>
        <div className='col-span-full md:col-start-2 md:col-span-10 relative bg-primary flex flex-col gap-10 md:gap-14 px-5 py-14 md:px-16 md:py-20'>
          {esquinas.map((pos) => (
            <MarcaPlano
              key={pos}
              oscuro
              size={16}
              className={`absolute ${pos}`}
            />
          ))}

          <EncabezadoSeccion
            oscuro
            volanta='Tradicional vs. modular'
            titulo={
              <>
                Construir con SIENNA o <br className='hidden md:block' />
                de forma tradicional.
              </>
            }
            descripcion='Fabricar en planta cambia el tiempo de obra, el precio y lo que pasa en tu terreno. La diferencia exacta depende del tamaño de la casa.'
          />

          <div
            role='table'
            aria-label='Comparación entre SIENNA Modular y la construcción tradicional'
            className='grid grid-cols-2 md:grid-cols-[240px_1fr_1fr]'>
            <div role='row' className='contents'>
              <div
                role='columnheader'
                className={`${celdaTradicional} hidden md:flex`}>
                <span className='sr-only'>Criterio</span>
              </div>
              <div role='columnheader' className={`${celdaSienna} md:py-6`}>
                <span className='font-medium text-base leading-6 md:text-lg md:leading-7 tracking-[-0.01em] text-strong'>
                  SIENNA Modular
                </span>
              </div>
              <div
                role='columnheader'
                className={`${celdaTradicional} md:py-6`}>
                <span className='font-medium text-base leading-6 md:text-lg md:leading-7 tracking-[-0.01em] text-white/60'>
                  Construcción tradicional
                </span>
              </div>
            </div>

            {comparacion.map((fila) => (
              <div role='row' key={fila.criterio} className='contents'>
                <div
                  role='rowheader'
                  className='col-span-2 md:col-span-1 flex items-center pt-6 pb-2 md:px-6 md:py-5 md:border-b md:border-dashed md:border-white/60 font-book text-sm leading-5 text-white'>
                  {fila.criterio}
                </div>
                <div role='cell' className={celdaSienna}>
                  <MarcaPlano />
                  <span className={`${textoCelda} text-strong`}>
                    {fila.sienna}
                  </span>
                </div>
                <div role='cell' className={celdaTradicional}>
                  <MarcaPlano tipo='circulo' oscuro />
                  <span className={`${textoCelda} text-white/60`}>
                    {fila.tradicional}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className='bg-secondary flex flex-col items-center gap-5 text-center px-6 py-12 md:p-16'>
            <p className='font-medium text-[26px] leading-8 md:text-4xl md:leading-[44px] tracking-[-0.01em] text-strong'>
              Y cada casa tiene{' '}
              <span className='text-primary/50'>precio cerrado</span> desde la
              firma.
            </p>
            <p className='font-Gotham-light text-base leading-[26px] text-primary/80 max-w-[560px]'>
              Desde la firma del contrato sabés cuánto vas a pagar. Fabricación
              en 60 a 90 días y montaje en unos 5 días.
            </p>
            <ContactButton variant='relleno' calendly text='Agendar reunión' />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Comparacion
