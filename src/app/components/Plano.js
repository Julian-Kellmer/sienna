// Lenguaje de plano: las marcas y líneas punteadas de un plano de arquitectura,
// usadas en todo el sitio. Mismos componentes que en Figma
// (Sistema de diseño › SIENNA · Lenguaje de plano).
//
// - Cruz (+): esquinas, intersecciones y "cerrado".
// - Círculo (○): referencias, volantas y "abierto".
// - oscuro: usar sobre fondos tinta (bg-primary).

export function MarcaPlano({
  tipo = 'cruz',
  oscuro = false,
  size = 12,
  className = '',
}) {
  const color = oscuro ? 'text-white/60' : 'text-primary/40'
  return (
    <svg
      aria-hidden='true'
      width={size}
      height={size}
      viewBox='0 0 12 12'
      fill='none'
      className={`shrink-0 ${color} ${className}`}>
      {tipo === 'circulo' ? (
        <circle cx='6' cy='6' r='3.5' stroke='currentColor' />
      ) : (
        <path d='M6 0V12M0 6H12' stroke='currentColor' />
      )}
    </svg>
  )
}

// Línea punteada con una marca en cada extremo. Estira al ancho (horizontal)
// o al alto (vertical) de su contenedor.
export function DivisorPlano({
  vertical = false,
  marca = 'cruz',
  oscuro = false,
  inicio = true,
  fin = true,
  className = '',
}) {
  const linea = oscuro ? 'border-white/30' : 'border-black/10'
  return (
    <div
      aria-hidden='true'
      className={`flex items-center ${vertical ? 'flex-col w-3 self-stretch' : 'w-full h-3'} ${className}`}>
      {inicio && <MarcaPlano tipo={marca} oscuro={oscuro} />}
      <div
        className={`flex-1 border-dashed ${linea} ${vertical ? 'border-l h-full' : 'border-t'}`}
      />
      {fin && <MarcaPlano tipo={marca} oscuro={oscuro} />}
    </div>
  )
}

// Etiqueta corta en mayúsculas sobre cada título de sección.
export function Volanta({ children, oscuro = false, marca = 'circulo' }) {
  return (
    <p
      className={`flex items-center gap-2.5 font-Gotham-light text-sm leading-5 uppercase tracking-[0.08em] ${
        oscuro ? 'text-white/60' : 'text-primary/50'
      }`}>
      <MarcaPlano tipo={marca} oscuro={oscuro} />
      {children}
    </p>
  )
}

// Encabezado estándar de sección: volanta + título a la izquierda y
// descripción a la derecha (abajo en móvil).
export function EncabezadoSeccion({
  volanta,
  titulo,
  descripcion,
  oscuro = false,
  as: Titulo = 'h2',
}) {
  return (
    <div className='flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12'>
      <div className='flex flex-col gap-5 md:max-w-[620px] lg:shrink-0'>
        {volanta && <Volanta oscuro={oscuro}>{volanta}</Volanta>}
        <Titulo
          className={`font-book text-[32px] leading-[36px] md:text-[48px] md:leading-[52px] tracking-[-0.02em] ${
            oscuro ? 'text-white' : 'text-strong'
          }`}>
          {titulo}
        </Titulo>
      </div>
      {descripcion && (
        <p
          className={`font-Gotham-light text-base leading-[26px] md:max-w-[440px] min-w-0 ${
            oscuro ? 'text-white/60' : 'text-primary/80'
          }`}>
          {descripcion}
        </p>
      )}
    </div>
  )
}
