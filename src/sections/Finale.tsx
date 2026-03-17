import { useState, type FormEvent } from 'react'

import { SectionHeading, Button } from '../components'
import { socialLinks } from '../data/socials'

export const Finale = () => {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (email.trim()) {
      setSubmitted(true)
      setEmail('')
    }
  }

  return (
    <section
      id="finale"
      className="relative py-16 md:py-24 px-4 sm:px-6 bg-gradient-to-b from-deep-brown via-navy to-deep-brown"
    >
      <div className="mx-auto max-w-3xl text-center">
        <SectionHeading
          title="Resta in Contatto"
          subtitle="Iscriviti alla newsletter per ricevere aggiornamenti sull'uscita e contenuti esclusivi"
        />

        {submitted ? (
          <div className="bg-teal/10 border border-teal/30 rounded p-4 sm:p-6 mb-8 md:mb-12">
            <p className="font-heading text-lg sm:text-xl text-teal">
              Grazie per l'iscrizione!
            </p>
            <p className="text-cream/60 text-xs sm:text-sm mt-2">
              Ti terremo aggiornato su tutte le novit&agrave;.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-8 md:mb-12 max-w-lg mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="La tua email"
              required
              className="flex-1 bg-navy/60 border border-gold/20 text-cream px-4 py-3 rounded placeholder:text-cream/30 focus:outline-none focus:border-gold/50 transition-colors text-base"
            />
            <Button type="submit">Iscriviti</Button>
          </form>
        )}

        <div className="flex justify-center gap-5 sm:gap-6">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-gold/20 text-cream/60 active:text-gold active:border-gold/50 md:hover:text-gold md:hover:border-gold/50 transition-colors"
            >
              <social.icon className="text-lg" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
