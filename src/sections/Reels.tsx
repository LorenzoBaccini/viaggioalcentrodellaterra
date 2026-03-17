import { useRef, useEffect } from 'react'

import { SectionHeading } from '../components'
import { asset } from '../utils/assets'

const reels = [
  { src: asset('images/video_reel_instagram.mp4'), label: 'Reel 1' },
  { src: asset('images/video_reel_instagram_2.mp4'), label: 'Reel 2' },
  { src: asset('images/video_reel_instagram_3.mp4'), label: 'Reel 3' },
]

const ReelCard = ({ src, label }: { src: string; label: string }) => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const card = cardRef.current
    if (!card) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        const video = videoRef.current
        if (!video) return
        if (entry.isIntersecting) {
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: 0.5 },
    )

    observer.observe(card)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={cardRef}
      className="relative flex-shrink-0 w-56 sm:w-60 md:w-64 aspect-[9/16] rounded-xl overflow-hidden bg-navy/60 border border-gold/10 md:hover:border-gold/30 transition-colors"
    >
      <video
        ref={videoRef}
        src={src}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        className="absolute inset-0 w-full h-full object-cover"
      />
    </div>
  )
}

export const Reels = () => {
  return (
    <section id="reels" className="bg-earth py-16 md:py-24 px-4 sm:px-6 overflow-hidden">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="Dietro le Quinte"
          subtitle="Segui il viaggio sui social"
        />

        {/* Horizontal scroll on mobile, centered grid on desktop */}
        <div className="flex md:justify-center gap-4 sm:gap-6 overflow-x-auto pb-4 md:pb-0 snap-x snap-mandatory scrollbar-hide">
          {reels.map((reel) => (
            <div key={reel.src} className="snap-center">
              <ReelCard src={reel.src} label={reel.label} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
