import type { IconType } from 'react-icons'
import { GiQuillInk, GiBookCover, GiMagnifyingGlass, GiScrollUnfurled } from 'react-icons/gi'

export type Feature = {
  icon: IconType
  title: string
  description: string
}

export const features: Feature[] = [
  {
    icon: GiQuillInk,
    title: 'Nuova Traduzione',
    description: 'Un lavoro filologico attento che restituisce la freschezza e il ritmo dell\'originale francese.',
  },
  {
    icon: GiBookCover,
    title: 'Edizione Integrale',
    description: 'Il testo completo senza tagli, con tutti i passaggi scientifici e le descrizioni originali.',
  },
  {
    icon: GiMagnifyingGlass,
    title: 'Note e Apparati',
    description: 'Apparato critico con note storiche, scientifiche e geografiche per un\'immersione totale.',
  },
  {
    icon: GiScrollUnfurled,
    title: 'Prefazione Inedita',
    description: 'Un saggio introduttivo che colloca l\'opera nel contesto letterario e scientifico dell\'epoca.',
  },
]
