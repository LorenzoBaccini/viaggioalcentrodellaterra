import { ParallaxSection, SectionHeading, Button } from '../components'
import { asset } from '../utils/assets'

export const Press = () => {
  return (
    <ParallaxSection
      id="press"
      imageSrc={asset('images/immagine_comunicato.png')}
      overlayOpacity={0.8}
    >
      <SectionHeading
        title="Press Kit"
        subtitle="Materiali per giornalisti, blogger e operatori culturali"
      />

      <div className="text-center space-y-4 sm:space-y-6">
        <p className="text-cream/70 max-w-2xl mx-auto leading-relaxed text-sm sm:text-base">
          Scarica il comunicato stampa, le immagini in alta risoluzione e
          le informazioni editoriali per la tua pubblicazione.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 sm:px-0">
          <Button href="#">Comunicato Stampa</Button>
          <Button variant="secondary" href="#">Immagini HD</Button>
          <Button variant="secondary" href="#">Scheda Libro</Button>
        </div>
      </div>
    </ParallaxSection>
  )
}
