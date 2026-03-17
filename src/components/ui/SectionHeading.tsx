type SectionHeadingProps = {
  title: string
  subtitle?: string
  light?: boolean
}

export const SectionHeading = ({ title, subtitle, light = true }: SectionHeadingProps) => {
  return (
    <div className="mb-8 md:mb-12 text-center">
      <h2
        className={`font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4 ${
          light ? 'text-gold' : 'text-gold'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`text-base sm:text-lg md:text-xl max-w-2xl mx-auto px-2 ${light ? 'text-cream/80' : 'text-cream/70'}`}>
          {subtitle}
        </p>
      )}
      <div className="mt-4 md:mt-6 mx-auto w-16 md:w-24 h-px bg-gold/40" />
    </div>
  )
}
