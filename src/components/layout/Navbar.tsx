import { useState, useEffect, useCallback } from 'react'

import { GiHamburgerMenu } from 'react-icons/gi'
import { IoClose } from 'react-icons/io5'

import { navigationItems } from '../../data/navigation'

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50)
      if (menuOpen) closeMenu()
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [menuOpen, closeMenu])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen ? 'bg-navy/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl flex items-center justify-between px-4 sm:px-6 py-3 md:py-4">
        <a href="#" className="font-heading text-sm sm:text-lg md:text-xl font-bold text-gold truncate mr-4">
          <span className="hidden sm:inline">Viaggio al Centro della Terra</span>
          <span className="sm:hidden">Viaggio al Centro</span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navigationItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="font-heading text-xs uppercase tracking-widest text-cream/70 hover:text-gold transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          className="lg:hidden text-cream text-2xl cursor-pointer shrink-0"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Chiudi menu' : 'Apri menu'}
        >
          {menuOpen ? <IoClose /> : <GiHamburgerMenu />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="border-t border-gold/20">
          <ul className="flex flex-col items-center gap-5 py-6">
            {navigationItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="font-heading text-sm uppercase tracking-widest text-cream/70 active:text-gold transition-colors"
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  )
}
