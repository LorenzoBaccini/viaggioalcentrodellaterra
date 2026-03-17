import type { IconType } from 'react-icons'
import { FaFacebookF, FaInstagram, FaXTwitter } from 'react-icons/fa6'

export type SocialLink = {
  icon: IconType
  label: string
  href: string
}

export const socialLinks: SocialLink[] = [
  { icon: FaFacebookF, label: 'Facebook', href: '#' },
  { icon: FaInstagram, label: 'Instagram', href: '#' },
  { icon: FaXTwitter, label: 'X / Twitter', href: '#' },
]
