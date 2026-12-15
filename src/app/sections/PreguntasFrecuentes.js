'use client'
import React, { useState } from 'react'
import faq from '../mockdata/faq'
import {
  DivisorPlano,
  EncabezadoSeccion,
  MarcaPlano,
} from '../components/Plano'

// Preguntas frecuentes (Figma: Propuesta · Home v2 › Preguntas frecuentes).
// Cerrada: cruz (+). Abierta: círculo (○) y respuesta. Las respuestas quedan
// siempre en el HTML (solo se pliegan) y se publican como FAQPage.

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map(({ pregunta, respuesta }) => ({
    '@type': 'Question',
    name: pregunta,
    acceptedAnswer: { '@type': 'Answer', text: respuesta },
  })),
}

const mitad = Math.ceil(faq.length / 2)
const columnas = [faq.slice(0, mitad), faq.slice(mitad)]

const PreguntasFrecuentes = () => {
  const [abierta, setAbierta] = useState(0)

  return (
    <section id='preguntas-frecuentes' className='layout-wrap py-16 md:py-24'>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className='layout-grid'>
        <div className='col-span-full md:col-start-2 md:col-span-10 flex flex-col gap-12 md:gap-16'>
          <EncabezadoSeccion
            volanta='Antes de empezar'
            titulo='Preguntas frecuentes.'
            descripcion='Lo que necesitás saber antes de empezar a construir con SIENNA.'
          />

          <div className='flex flex-col md:flex-row md:items-start md:gap-12'>
            {columnas.map((columna, c) => (
              <div key={c} className='flex-1 flex flex-col'>
                <DivisorPlano className={c > 0 ? 'hidden md:flex' : ''} />
                {columna.map((item, i) => {
                  const indice = c * mitad + i
                  const estaAbierta = abierta === indice
                  const id = `faq-${indice}`
                  return (
                    <div key={id}>
                      <h3>
                        <button
                          type='button'
                          aria-expanded={estaAbierta}
                          aria-controls={id}
                          onClick={() =>
                            setAbierta(estaAbierta ? null : indice)
                          }
                          className={`w-full flex items-center gap-6 pt-6 md:pr-10 text-left cursor-pointer transition-[padding] duration-300 ${
                            estaAbierta ? 'pb-3' : 'pb-6'
                          }`}>
                          <span className='flex-1 font-medium text-base leading-6 md:text-lg md:leading-7 tracking-[-0.01em] text-strong'>
                            {item.pregunta}
                          </span>
                          <MarcaPlano
                            tipo={estaAbierta ? 'circulo' : 'cruz'}
                            size={16}
                          />
                        </button>
                      </h3>
                      <div
                        id={id}
                        role='region'
                        className={`grid transition-[grid-template-rows] duration-300 ${
                          estaAbierta ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                        }`}>
                        <div className='overflow-hidden'>
                          <p className='font-Gotham-light text-base leading-[26px] text-primary/80 pb-6 md:pr-10'>
                            {item.respuesta}
                          </p>
                        </div>
                      </div>
                      <DivisorPlano />
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default PreguntasFrecuentes
