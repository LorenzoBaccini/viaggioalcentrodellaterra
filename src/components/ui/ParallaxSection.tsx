import type { ReactNode } from 'react'

type ParallaxSectionProps = {
  imageSrc: string
  overlayOpacity?: number
  minHeight?: string
  children: ReactNode
  id?: string
  className?: string
}

export const ParallaxSection = ({
  imageSrc,
  overlayOpacity = 0.6,
  minHeight = '100vh',
  children,
  id,
  className = '',
}: ParallaxSectionProps) => {
  return (
    <section id={id} className={`relative overflow-hidden ${className}`}>
      {/* Desktop: fixed bg | Mobile: static scaled image */}
      <div
        className="absolute inset-0 hidden md:block bg-center bg-cover bg-fixed"
        style={{ backgroundImage: `url(${imageSrc})` }}
      />
      <div className="absolute inset-0 block md:hidden">
        <img
          src={imageSrc}
          alt=""
          className="h-full w-full object-cover scale-110"
          loading="lazy"
        />
      </div>

      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: `rgba(16, 32, 55, ${overlayOpacity})` }}
      />

      {/* Content - auto height on mobile, minHeight on desktop */}
      <div
        className="relative z-10 flex items-center justify-center px-4 sm:px-6 py-16 md:py-24"
        style={{ minHeight: `min(${minHeight}, 100vh)` }}
      >
        <div className="mx-auto max-w-5xl w-full">
          {children}
        </div>
      </div>
    </section>
  )
}
