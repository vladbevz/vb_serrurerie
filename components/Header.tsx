'use client'

import { useState, useEffect } from 'react'
import { Phone, Menu, X, Lock } from 'lucide-react'

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'À propos' },
  { href: '#zones', label: 'Zones' },
  { href: '#contact', label: 'Contact' },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      {/* Emergency top bar — tablet/desktop only */}
      <div className="hidden sm:block fixed top-0 left-0 right-0 z-50 bg-navy-light border-b border-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-10">
          <p className="text-gold text-xs sm:text-sm font-medium">
            🔧 Artisan local • Disponible 24h/24 — 7j/7 • Dimanche et jours fériés
          </p>
          <a
            href="tel:0611742058"
            className="flex items-center gap-2 text-white hover:text-gold transition-colors font-bold text-sm"
          >
            <Phone size={13} className="shrink-0" />
            06 11 74 20 58
          </a>
        </div>
      </div>

      {/* Main header — top-0 on mobile, top-10 on sm+ */}
      <header
        className={`fixed top-0 sm:top-10 left-0 right-0 z-40 transition-all duration-400 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-[0_2px_24px_rgba(15,23,42,0.1)] py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <Lock size={18} className="text-navy" strokeWidth={2.5} />
            </div>
            <div>
              <div
                className={`font-display font-bold text-xl leading-none transition-colors ${
                  isScrolled ? 'text-navy' : 'text-white'
                }`}
              >
                VB Serrurerie
              </div>
              <div className="text-gold text-xs font-medium leading-none mt-0.5">
                ETS Van Beveren
              </div>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`font-medium text-sm transition-colors hover:text-gold relative group ${
                  isScrolled ? 'text-navy' : 'text-white/90'
                }`}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold group-hover:w-full transition-all duration-300 rounded" />
              </a>
            ))}
          </nav>

          {/* CTA button */}
          <a
            href="tel:0611742058"
            className="hidden md:flex items-center gap-2 bg-gold hover:bg-gold-light text-navy font-bold text-sm px-6 py-3 rounded-full transition-all duration-300 hover:scale-105 phone-pulse"
          >
            <Phone size={15} />
            Appeler maintenant
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              isScrolled ? 'text-navy hover:bg-gray-100' : 'text-white hover:bg-white/10'
            }`}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-30 md:hidden transition-all duration-300 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-navy/80 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 h-full w-72 max-w-full bg-white shadow-2xl transition-transform duration-300 ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-gold rounded-full flex items-center justify-center">
                <Lock size={15} className="text-navy" />
              </div>
              <span className="font-display font-bold text-navy text-lg">VB Serrurerie</span>
            </div>
            <button
              onClick={() => setMobileOpen(false)}
              className="p-2 text-gray-400 hover:text-navy rounded-lg"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="p-6 flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center py-3 px-4 text-navy font-medium rounded-xl hover:bg-cream hover:text-gold transition-colors border-b border-gray-50 last:border-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="px-6 mt-4 flex flex-col gap-3">
            <a
              href="tel:0611742058"
              className="flex items-center justify-center gap-2 bg-gold text-navy font-bold py-4 rounded-2xl text-lg shadow-lg"
              onClick={() => setMobileOpen(false)}
            >
              <Phone size={20} />
              06 11 74 20 58
            </a>
            <a
              href="#contact"
              className="flex items-center justify-center gap-2 border-2 border-navy text-navy font-semibold py-3.5 rounded-2xl"
              onClick={() => setMobileOpen(false)}
            >
              Devis gratuit
            </a>
          </div>

          <div className="px-6 mt-8 p-4 bg-cream rounded-2xl mx-6">
            <p className="text-xs text-gray-500 font-medium">Disponible</p>
            <p className="text-navy font-bold">24h/24 — 7j/7</p>
            <p className="text-xs text-gray-500 mt-1">Dimanche et jours fériés</p>
          </div>
        </div>
      </div>
    </>
  )
}
