import { ParallaxSection, SectionHeading, TimelineItem } from '../components'
import { timelineSteps } from '../data/timeline'
import { asset } from '../utils/assets'

export const Viaggio = () => {
  return (
    <ParallaxSection
      id="viaggio"
      imageSrc={asset('images/Immagini_varie_1.png')}
      overlayOpacity={0.8}
    >
      <SectionHeading
        title="Il Viaggio"
        subtitle="Dalla superficie agli abissi: le tappe dell'avventura"
      />

      <div className="mx-auto max-w-2xl">
        {timelineSteps.map((step, i) => (
          <TimelineItem
            key={step.step}
            step={step.step}
            title={step.title}
            description={step.description}
            isLast={i === timelineSteps.length - 1}
          />
        ))}
      </div>
    </ParallaxSection>
  )
}
