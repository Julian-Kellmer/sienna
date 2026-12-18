'use client'
import React, { useState } from 'react'
import {
  CONTORNO,
  LIMITES,
  LOCALIDADES,
  MAPA_ALTO,
  MAPA_ANCHO,
  OBRAS,
} from '../utils/mapaArgentina'
import { PROYECTOS_REALIZADOS, ZONAS } from '../utils/site'
import { DivisorPlano, MarcaPlano, Volanta } from '../components/Plano'

// Mapa de obras: un punto por cada una de las obras SIENNA. Las obras
// destacadas (ZONAS con localidades) se recorren con las flechas o tocando su
// punto; el resto son puntos fijos. No muestra la fábrica (no publicamos su
// ubicación).

const zonasEnMapa = ZONAS.filter((z) =>
  (z.localidades || []).some((l) => LOCALIDADES[l]),
)

// Posición en % dentro del mapa, para ubicar puntos y pin sobre el SVG.
const posicion = (localidad) => {
  const [x, y] = LOCALIDADES[localidad]
  return {
    left: `${(x / MAPA_ANCHO) * 100}%`,
    top: `${(y / MAPA_ALTO) * 100}%`,
  }
}

const Flecha = ({ izquierda = false }) => (
  <svg
    aria-hidden='true'
    width='22'
    height='12'
    viewBox='0 0 22 12'
    fill='none'
    className={izquierda ? 'rotate-180' : ''}>
    <path d='M0 6H21M21 6L16 1M21 6L16 11' stroke='currentColor' />
  </svg>
)

// children: bloque opcional que va debajo del mapa, dentro del fondo oscuro
// (por ejemplo el cierre con llamados a la acción).
const MapaObras = ({ children }) => {
  const [activa, setActiva] = useState(0)
  const zona = zonasEnMapa[activa]
  const total = zonasEnMapa.length
  const mover = (paso) => setActiva((i) => (i + paso + total) % total)
  const pin = posicion(zona.localidades.find((l) => LOCALIDADES[l]))

  return (
    <section
      id='mapa-de-obras'
      className='bg-primary layout-wrap py-16 md:py-24'>
      <div className='layout-grid gap-y-12'>
        {/* Texto */}
        <div className='col-span-full md:col-start-2 md:col-span-5 flex flex-col gap-8 md:pt-8'>
          <Volanta oscuro>Dónde trabajamos</Volanta>
          <h2 className='font-book text-[32px] leading-[36px] md:text-[48px] md:leading-[52px] tracking-[-0.02em] text-white'>
            Obras en todo el país
            <span
              key={zona.provincia}
              className='block text-white/40 animate-[fadeInUp_0.5s_ease-out]'>
              {zona.provincia}
            </span>
          </h2>
          <p className='font-Gotham-light text-base leading-[26px] text-white/60 max-w-[440px]'>
            Llevamos {PROYECTOS_REALIZADOS} obras en el país. Fabricamos cada
            casa en planta propia y la llevamos en camión a cualquier provincia.
            Con las flechas recorrés algunas obras seleccionadas.
          </p>

          <div className='flex items-center gap-6 text-white'>
            <button
              type='button'
              onClick={() => mover(-1)}
              aria-label='Zona anterior'
              className='p-2 -m-2 opacity-70 hover:opacity-100 transition-opacity cursor-pointer outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-white/60 focus-visible:outline-offset-4'>
              <Flecha izquierda />
            </button>
            <button
              type='button'
              onClick={() => mover(1)}
              aria-label='Zona siguiente'
              className='p-2 -m-2 opacity-70 hover:opacity-100 transition-opacity cursor-pointer outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-white/60 focus-visible:outline-offset-4'>
              <Flecha />
            </button>
            <span className='font-book text-sm text-white/40 tabular-nums'>
              {String(activa + 1).padStart(2, '0')} /{' '}
              {String(total).padStart(2, '0')}
            </span>
          </div>

          <div className='flex flex-col gap-4' aria-live='polite'>
            <DivisorPlano oscuro />
            <p className='font-medium text-lg leading-7 text-white'>
              Obras en {zona.provincia}
            </p>
            <ul className='flex flex-col gap-3'>
              {zona.obras.map((obra) => (
                <li
                  key={obra}
                  className='flex items-start gap-3 font-Gotham-light text-base leading-[26px] text-white/60'>
                  <MarcaPlano tipo='circulo' oscuro className='mt-[7px]' />
                  {obra}
                </li>
              ))}
            </ul>
            <DivisorPlano oscuro />
          </div>
        </div>

        {/* Mapa */}
        <div className='col-span-full md:col-start-7 md:col-span-5 flex justify-center'>
          <div
            className='relative w-full max-w-[300px] md:max-w-none md:w-auto md:h-[min(80vh,820px)]'
            style={{ aspectRatio: `${MAPA_ANCHO} / ${MAPA_ALTO}` }}>
            <svg
              viewBox={`0 0 ${MAPA_ANCHO} ${MAPA_ALTO}`}
              className='absolute inset-0 w-full h-full overflow-visible'
              role='img'
              aria-label={`Mapa de Argentina con las ${PROYECTOS_REALIZADOS} obras de SIENNA`}>
              <path
                d={LIMITES}
                fill='none'
                stroke='rgba(255,255,255,0.22)'
                strokeWidth='0.8'
                vectorEffect='non-scaling-stroke'
              />
              <path
                d={CONTORNO}
                fill='none'
                stroke='rgba(255,255,255,0.6)'
                strokeWidth='1'
                vectorEffect='non-scaling-stroke'
              />
              {/* Resto de las obras: puntos fijos, sin interacción */}
              {OBRAS.map(([x, y], i) => (
                <circle
                  key={i}
                  cx={x}
                  cy={y}
                  r='3'
                  fill='rgba(255,255,255,0.5)'
                />
              ))}
            </svg>

            {/* Puntos: uno por localidad con obra */}
            {zonasEnMapa.map((z, i) =>
              z.localidades
                .filter((l) => LOCALIDADES[l])
                .map((l) => {
                  const esActiva = i === activa
                  return (
                    <button
                      key={l}
                      type='button'
                      onClick={() => setActiva(i)}
                      aria-label={`${l}, ${z.provincia}`}
                      aria-pressed={esActiva}
                      style={posicion(l)}
                      className='group absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center cursor-pointer'>
                      <span
                        className={`block rounded-full bg-white transition-all duration-300 ${
                          esActiva
                            ? 'w-2.5 h-2.5'
                            : 'w-2 h-2 opacity-60 group-hover:opacity-100'
                        }`}
                      />
                      <span className='pointer-events-none absolute left-1/2 bottom-full mb-1 -translate-x-1/2 whitespace-nowrap bg-white text-primary font-book text-xs px-2 py-1 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity'>
                        {l}
                      </span>
                    </button>
                  )
                }),
            )}

            {/* Pin de la zona elegida */}
            <div
              aria-hidden='true'
              style={pin}
              className='pointer-events-none absolute -translate-x-1/2 -translate-y-full -mt-2 transition-[left,top] duration-700 ease-out'>
              <div className='flex flex-col items-center drop-shadow-[0_4px_8px_rgba(0,0,0,0.25)]'>
                <div className='w-11 h-11 rounded-full bg-white flex items-center justify-center'>
                  <img src='/ISO.svg' alt='' className='w-7' />
                </div>
                <div className='w-0 h-0 border-x-[6px] border-x-transparent border-t-[8px] border-t-white -mt-px' />
              </div>
            </div>
          </div>
        </div>

        {children && (
          <div className='col-span-full md:col-start-2 md:col-span-10 mt-4 md:mt-12'>
            {children}
          </div>
        )}
      </div>
    </section>
  )
}

export default MapaObras
