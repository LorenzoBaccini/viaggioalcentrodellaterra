export type TimelineStep = {
  step: number
  title: string
  description: string
}

export const timelineSteps: TimelineStep[] = [
  {
    step: 1,
    title: 'Amburgo, 1863',
    description: 'Il Professor Lidenbrock scopre un misterioso manoscritto runico di Arne Saknussemm che indica la via per il centro della Terra.',
  },
  {
    step: 2,
    title: 'La Discesa nello Snæfellsjökull',
    description: 'Axel, Lidenbrock e la guida Hans penetrano nel cratere del vulcano islandese, iniziando la discesa negli abissi terrestri.',
  },
  {
    step: 3,
    title: 'Il Mare Sotterraneo',
    description: 'Scoprono un oceano immenso illuminato da fenomeni elettrici, popolato da creature preistoriche e foreste di funghi giganti.',
  },
  {
    step: 4,
    title: 'La Risalita',
    description: 'Un\'eruzione vulcanica li riporta in superficie attraverso lo Stromboli, completando il viaggio più straordinario mai compiuto.',
  },
]
