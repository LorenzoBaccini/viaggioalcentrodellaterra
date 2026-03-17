import { ParallaxSection, SectionHeading } from '../components'
import { asset } from '../utils/assets'

export const Romanzo = () => {
  return (
    <ParallaxSection
      id="romanzo"
      imageSrc={asset('images/Immagini_varie.png')}
      overlayOpacity={0.75}
    >
      <SectionHeading
        title="Il Romanzo"
        subtitle="Un viaggio nell'ignoto che ha definito un genere letterario"
      />

      <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
        <div className="space-y-4 sm:space-y-6">
          <p className="text-cream/80 leading-relaxed text-base sm:text-lg">
            Pubblicato nel 1864, <em>Viaggio al centro della Terra</em> è
            il romanzo che ha consacrato Jules Verne come padre della
            fantascienza moderna. Un'opera visionaria che intreccia rigore
            scientifico e immaginazione sfrenata.
          </p>
          <p className="text-cream/80 leading-relaxed text-sm sm:text-base">
            Il Professor Otto Lidenbrock, il nipote Axel e la guida Hans
            intraprendono una discesa attraverso il cratere dello
            Snæfellsjökull, in Islanda, per raggiungere il centro del
            nostro pianeta. Ciò che troveranno supera ogni immaginazione.
          </p>
        </div>

        <blockquote className="border-l-4 border-gold pl-4 sm:pl-6 py-3 sm:py-4">
          <p className="font-heading text-lg sm:text-xl md:text-2xl text-gold/90 italic leading-relaxed">
            &ldquo;La scienza, ragazzo mio, è fatta di errori, ma di errori
            che è bene commettere, perché conducono poco a poco alla
            verità.&rdquo;
          </p>
          <footer className="mt-3 sm:mt-4 text-xs sm:text-sm text-cream/50 uppercase tracking-wider">
            &mdash; Prof. Lidenbrock
          </footer>
        </blockquote>
      </div>
    </ParallaxSection>
  )
}
