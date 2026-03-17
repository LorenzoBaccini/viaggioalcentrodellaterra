import { SectionHeading } from '../components'
import { asset } from '../utils/assets'

const editions = [
  {
    image: asset('images/libro.png'),
    title: 'Edizione Standard',
    description: 'La nuova traduzione integrale con apparato critico, note storiche e prefazione inedita. Copertina illustrata con artwork originale.',
  },
  {
    image: asset('images/libro_edizione_limitata.png'),
    title: 'Edizione Limitata',
    subtitle: 'Modern Deluxe',
    description: 'Edizione numerata con copertina rigida, illustrazioni esclusive, annotazioni a tecnologia integrata e finiture in oro. Per i veri collezionisti.',
  },
]

export const Edizioni = () => {
  return (
    <section id="edizioni" className="bg-deep-brown py-16 md:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="Le Edizioni"
          subtitle="Due modi per possedere un capolavoro"
        />

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
          {editions.map((edition) => (
            <div key={edition.title} className="group flex flex-col items-center text-center">
              <div className="relative mb-6 sm:mb-8">
                <div className="absolute -inset-4 bg-gold/5 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <img
                  src={edition.image}
                  alt={edition.title}
                  className="relative w-56 sm:w-64 md:w-72 lg:w-80 object-contain drop-shadow-2xl transition-transform duration-500 md:group-hover:scale-105"
                />
              </div>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-gold mb-1">
                {edition.title}
              </h3>
              {edition.subtitle && (
                <p className="font-heading text-xs sm:text-sm uppercase tracking-widest text-teal mb-3">
                  {edition.subtitle}
                </p>
              )}
              <p className="text-cream/70 text-sm sm:text-base leading-relaxed max-w-sm">
                {edition.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
