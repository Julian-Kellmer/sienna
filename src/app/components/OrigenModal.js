'use client'

import { useEffect, useRef, useState } from 'react'
import { ORIGENES, elegirOrigen } from '../utils/attribution'

// Pregunta de un solo paso antes de abrir WhatsApp: "¿Cómo nos conociste?".
// Se muestra una vez por navegador; la respuesta viaja en el mensaje.
export default function OrigenModal() {
  const [pedido, setPedido] = useState(null)
  const primero = useRef(null)

  useEffect(() => {
    window.__siennaOrigenModal = true
    const abrir = (e) => setPedido(e.detail)
    window.addEventListener('sienna:origen', abrir)
    return () => {
      window.__siennaOrigenModal = false
      window.removeEventListener('sienna:origen', abrir)
    }
  }, [])

  useEffect(() => {
    if (!pedido) return
    primero.current?.focus()
    const esc = (e) => e.key === 'Escape' && setPedido(null)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [pedido])

  if (!pedido) return null

  const elegir = (origen) => {
    elegirOrigen(pedido.phone, pedido.message, origen)
    setPedido(null)
  }

  return (
    <div
      className='fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm p-4'
      onClick={() => setPedido(null)}>
      <div
        role='dialog'
        aria-modal='true'
        aria-labelledby='origen-titulo'
        className='w-full max-w-md bg-secondary text-primary p-6 sm:p-8 flex flex-col gap-5'
        onClick={(e) => e.stopPropagation()}>
        <div className='flex justify-between items-start gap-4'>
          <div className='flex flex-col gap-1'>
            <h2
              id='origen-titulo'
              className='text-2xl font-bold tracking-tight'>
              ¿Cómo nos conociste?
            </h2>
            <p className='font-Gotham-light text-sm text-primary/70'>
              Un toque y te llevamos a WhatsApp.
            </p>
          </div>
          <button
            type='button'
            onClick={() => setPedido(null)}
            aria-label='Cerrar'
            className='text-primary/60 hover:text-primary text-xl leading-none'>
            ×
          </button>
        </div>
        <div className='grid grid-cols-2 gap-2'>
          {ORIGENES.map((o, i) => (
            <button
              key={o}
              ref={i === 0 ? primero : undefined}
              type='button'
              onClick={() => elegir(o)}
              className={`border border-dashed border-primary/50 hover:border-primary hover:bg-primary/10 px-3 py-3 text-sm text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                i === ORIGENES.length - 1 && ORIGENES.length % 2 === 1 ? 'col-span-2' : ''
              }`}>
              {o}
            </button>
          ))}
        </div>
        <button
          type='button'
          onClick={() => elegir(null)}
          className='self-start text-sm text-primary/60 underline hover:text-primary'>
          Prefiero no responder
        </button>
      </div>
    </div>
  )
}
