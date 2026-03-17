import { useRef, useEffect, useState } from 'react'

import { asset } from '../utils/assets'

export const VideoTrailer = () => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.3 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (isVisible) {
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }, [isVisible])

  return (
    <section
      ref={sectionRef}
      id="trailer"
      className="relative w-full h-screen overflow-hidden bg-black"
    >
      <video
        ref={videoRef}
        src={asset('images/video_definitivo.mp4')}
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Gradient overlays for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy/60 via-transparent to-navy/70 pointer-events-none" />

      {/* Text overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-end pb-16 sm:pb-20 md:pb-24 px-4 sm:px-6 pointer-events-none">
        <p className="font-heading text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] text-gold/70 mb-2 sm:mb-3">
          Guarda il trailer
        </p>
        <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-cream text-center leading-tight">
          Discendi nelle Profondità
        </h2>
      </div>
    </section>
  )
}
