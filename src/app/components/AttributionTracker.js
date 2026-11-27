'use client'

import { useEffect } from 'react'
import { captureAttribution } from '../utils/attribution'

// Registra de dónde llegó la visita (UTM, referrer, página de entrada).
// Corre una vez por carga: el layout no se vuelve a montar al navegar
// dentro del sitio. No muestra nada.
export default function AttributionTracker() {
  useEffect(() => {
    captureAttribution()
  }, [])

  return null
}
