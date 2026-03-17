type TimelineItemProps = {
  step: number
  title: string
  description: string
  isLast?: boolean
}

export const TimelineItem = ({ step, title, description, isLast = false }: TimelineItemProps) => {
  return (
    <div className="relative flex gap-4 sm:gap-6 md:gap-8">
      {/* Line + dot */}
      <div className="flex flex-col items-center">
        <div className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border-2 border-gold bg-navy font-heading text-xs sm:text-sm font-bold text-gold">
          {step}
        </div>
        {!isLast && <div className="mt-2 w-px flex-1 bg-gold/30" />}
      </div>

      {/* Content */}
      <div className={`pb-8 sm:pb-10 ${isLast ? 'pb-0' : ''}`}>
        <h3 className="font-heading text-lg sm:text-xl md:text-2xl font-bold text-gold mb-1 sm:mb-2">{title}</h3>
        <p className="text-cream/80 leading-relaxed text-sm sm:text-base">{description}</p>
      </div>
    </div>
  )
}
