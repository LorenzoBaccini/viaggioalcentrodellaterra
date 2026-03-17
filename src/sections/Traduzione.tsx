import { ParallaxSection, SectionHeading, Button } from '../components'
import { features } from '../data/features'
import { asset } from '../utils/assets'

export const Traduzione = () => {
  return (
    <ParallaxSection
      id="traduzione"
      imageSrc={asset('images/Immagini_varie_2.png')}
      overlayOpacity={0.8}
    >
      <SectionHeading
        title="La Traduzione"
        subtitle="Un'opera filologica che restituisce la voce autentica di Verne"
      />

      <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mb-8 md:mb-12">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="bg-navy/40 backdrop-blur-sm border border-gold/10 p-4 sm:p-6 rounded transition-colors active:border-gold/30 md:hover:border-gold/30"
          >
            <feature.icon className="text-2xl sm:text-3xl text-teal mb-3 sm:mb-4" />
            <h3 className="font-heading text-base sm:text-lg font-bold text-gold mb-1 sm:mb-2">
              {feature.title}
            </h3>
            <p className="text-cream/70 text-xs sm:text-sm leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>

      <div className="text-center">
        <Button href="#finale">Richiedi Informazioni</Button>
      </div>
    </ParallaxSection>
  )
}
