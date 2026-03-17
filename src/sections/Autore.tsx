import { SectionHeading } from '../components'
import { asset } from '../utils/assets'

export const Autore = () => {
  return (
    <section id="autore" className="bg-earth py-16 md:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          title="L'Autore"
          subtitle="Il visionario che ha immaginato il futuro"
        />

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute -inset-3 bg-gold/10 rounded-full blur-xl" />
              <img
                src={asset('images/ritratto_Jules_verne.png')}
                alt="Ritratto di Jules Verne"
                className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 object-cover rounded-full border-2 border-gold/30"
              />
            </div>
          </div>

          <div className="space-y-4 sm:space-y-6">
            <p className="text-cream/80 leading-relaxed text-base sm:text-lg">
              <strong className="text-gold">Jules Verne</strong> (1828–1905) è
              considerato il padre della fantascienza e uno degli autori più
              tradotti al mondo. Le sue opere hanno anticipato sottomarini,
              viaggi spaziali e tecnologie che sarebbero diventate realtà
              solo decenni dopo.
            </p>
            <p className="text-cream/80 leading-relaxed text-sm sm:text-base">
              Con oltre sessanta romanzi nella serie dei{' '}
              <em>Viaggi Straordinari</em>, Verne ha creato un universo
              letterario in cui scienza, avventura e immaginazione si fondono
              in narrazioni che continuano a incantare lettori di ogni età.
            </p>
            <p className="text-cream/60 text-xs sm:text-sm italic">
              &ldquo;Tutto ciò che una persona può immaginare, altri possono
              renderlo reale.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
