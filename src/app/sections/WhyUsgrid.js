'use client'
import React, { useEffect, useRef } from 'react'
import info from '../mockdata/whyus'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { DivisorPlano, EncabezadoSeccion } from '../components/Plano'

// Beneficios en grilla de 3 columnas, filas separadas por divisores de plano
// (Figma: Propuesta · Home v2 › Por qué elegirnos).
const filas = []
for (let i = 0; i < info.length; i += 3) filas.push(info.slice(i, i + 3))

const WhyUs = () => {
  const filasRef = useRef([])

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      filasRef.current.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 85%' },
          },
        )
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id='nosotros' className='layout-wrap py-16 md:py-24'>
      <div className='layout-grid'>
        <div className='col-span-full md:col-start-2 md:col-span-10 flex flex-col gap-12 md:gap-16'>
          <EncabezadoSeccion
            volanta='Por qué SIENNA'
            titulo={
              <>
                Por qué elegirnos es <br className='hidden md:block' />
                la mejor opción.
              </>
            }
            descripcion='En SIENNA nuestra prioridad siempre sos vos. Diseñamos, fabricamos e instalamos cada casa con el mismo estándar de calidad.'
          />

          <div className='flex flex-col'>
            {filas.map((fila, f) => (
              <React.Fragment key={f}>
                <DivisorPlano />
                <div
                  ref={(el) => (filasRef.current[f] = el)}
                  className='grid grid-cols-1 md:grid-cols-3 md:gap-8'>
                  {fila.map((item, i) => (
                    <div key={item.title}>
                      {i > 0 && <DivisorPlano className='md:hidden' />}
                      <div className='flex flex-col gap-3 py-8 md:pr-8'>
                        <img className='w-8 h-8 mb-5' src={item.icon} alt='' />
                        <h3 className='font-medium text-lg leading-7 tracking-[-0.01em] text-strong'>
                          {item.title}
                        </h3>
                        <p className='font-Gotham-light text-base leading-[26px] text-primary/80'>
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </React.Fragment>
            ))}
            <DivisorPlano />
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyUs
