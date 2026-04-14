'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Award, MapPin, Clock, Users, CheckCircle, Phone } from 'lucide-react'

const stats = [
  { value: 12, suffix: 'ans', label: "d'expérience" },
  { value: 4, suffix: '', label: 'départements couverts' },
  { value: 500, suffix: '+', label: 'clients satisfaits' },
  { value: 24, suffix: '/7', label: 'disponibilité' },
]

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const duration = 1800
          const step = Math.ceil(target / (duration / 16))
          let current = 0
          const timer = setInterval(() => {
            current = Math.min(current + step, target)
            setCount(current)
            if (current >= target) clearInterval(timer)
          }, 16)
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  )
}

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Image column */}
          <div className="relative">
            {/* Main image */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] max-w-md mx-auto lg:mx-0 shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1621905251918-48416bd8575a?q=80&w=800&auto=format&fit=crop"
                alt="Florian Van Beveren, artisan serrurier"
                fill
                className="object-cover"
              />
              {/* Overlay gradient at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />

              {/* Badge on image */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center shrink-0">
                      <Award size={22} className="text-navy" />
                    </div>
                    <div>
                      <p className="font-display font-bold text-navy text-sm">Certifié CAP Serrurerie</p>
                      <p className="text-gray-500 text-xs">Artisan qualifié RGE reconnu</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating stats card */}
            <div className="absolute -right-4 top-12 bg-navy rounded-2xl p-5 shadow-2xl hidden lg:block">
              <div className="flex items-center gap-2 mb-1">
                <Clock size={16} className="text-gold" />
                <span className="text-white font-bold text-sm">Réponse rapide</span>
              </div>
              <p className="text-gold font-black font-display text-3xl">30 min</p>
              <p className="text-white/60 text-xs">temps d'intervention moyen</p>
            </div>

            {/* Decorative circle */}
            <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-gold/10 rounded-full blur-2xl" />
          </div>

          {/* Text column */}
          <div>
            <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-3">
              Qui sommes-nous
            </p>
            <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-navy leading-tight mb-6 section-title left">
              Florian Van Beveren,
              <br />
              <span className="text-gold">votre artisan local</span>
            </h2>

            <div className="space-y-4 text-gray-600 leading-relaxed mb-8 mt-8">
              <p>
                Avec plus de <strong className="text-navy">12 ans d'expérience</strong> dans la serrurerie,
                Florian Van Beveren est l'artisan de référence dans la région Gard, Hérault, Vaucluse
                et Bouches-du-Rhône. Titulaire du <strong className="text-navy">CAP Serrurerie</strong>, il
                intervient directement chez vous, sans intermédiaire ni sous-traitant.
              </p>
              <p>
                Contrairement aux grandes plateformes nationales qui surfacturent en sous-traitant à des
                prestataires inconnus, ETS Van Beveren vous garantit la{' '}
                <strong className="text-navy">transparence totale des prix</strong>, la qualité du travail
                et un suivi personnalisé.
              </p>
              <p>
                Disponible <strong className="text-navy">24h/24, 7j/7</strong>, dimanches et jours fériés
                inclus, Florian met son expertise au service de votre sécurité partout dans un rayon
                de 30 km autour de Nîmes.
              </p>
            </div>

            {/* Checklist */}
            <ul className="space-y-3 mb-10">
              {[
                'Artisan local, pas de sous-traitance',
                'Devis gratuit, prix annoncé avant intervention',
                'Garantie satisfaction sur toutes les prestations',
                'Pièces et main-d\'œuvre garanties',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-gold shrink-0 mt-0.5" />
                  <span className="text-gray-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <a
              href="tel:0611742058"
              className="inline-flex items-center gap-3 bg-gold hover:bg-gold-light text-navy font-bold text-lg px-8 py-4 rounded-2xl transition-all duration-300 hover:scale-105 shadow-lg shadow-gold/25"
            >
              <Phone size={20} />
              06 11 74 20 58
            </a>
          </div>
        </div>

        {/* Stats counters */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map(({ value, suffix, label }) => (
            <div
              key={label}
              className="text-center bg-cream rounded-2xl p-6 border border-gold/15"
            >
              <div className="font-display font-black text-4xl md:text-5xl text-navy mb-1">
                <Counter target={value} suffix={suffix} />
              </div>
              <div className="text-gray-500 text-sm font-medium">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
