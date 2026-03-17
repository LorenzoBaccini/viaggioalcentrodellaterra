import { Button } from '../components'
import { asset } from '../utils/assets'

export const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen overflow-hidden flex items-center justify-center">
      {/* Desktop: fixed bg */}
      <div
        className="absolute inset-0 hidden md:block bg-center bg-cover bg-fixed"
        style={{ backgroundImage: `url(${asset('images/hero.png')})` }}
      />
      {/* Mobile: static image */}
      <div className="absolute inset-0 block md:hidden">
        <img src={asset('images/hero.png')} alt="" className="h-full w-full object-cover scale-110" />
      </div>

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/50 to-navy/80" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl">
        <p className="font-heading text-xs sm:text-sm md:text-base uppercase tracking-[0.2em] sm:tracking-[0.3em] text-gold/80 mb-4 sm:mb-6">
          Jules Verne
        </p>
        <h1 className="font-heading text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-cream leading-tight mb-4 sm:mb-6">
          Viaggio al Centro
          <br />
          <span className="text-gold">della Terra</span>
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-cream/70 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed">
          Una nuova traduzione italiana del capolavoro che ha dato vita
          al romanzo d'avventura scientifica. Riscopri il viaggio che ha
          ispirato generazioni di esploratori.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 sm:px-0">
          <Button href="#traduzione">Scopri l'Edizione</Button>
          <Button variant="secondary" href="#romanzo">Il Romanzo</Button>
        </div>
      </div>
    </section>
  )
}
