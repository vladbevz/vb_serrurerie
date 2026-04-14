import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Marie L.',
    location: 'Nîmes',
    stars: 5,
    date: 'il y a 2 semaines',
    text: "Florian est intervenu en moins de 30 minutes un dimanche soir ! Porte ouverte sans aucun dommage, serrure changée dans la foulée. Prix parfaitement raisonnable et annoncé avant l'intervention. Je recommande sans hésitation.",
    service: 'Ouverture de porte urgente',
  },
  {
    name: 'Jean-Pierre M.',
    location: 'Avignon',
    stars: 5,
    date: 'il y a 1 mois',
    text: "Excellent artisan, très professionnel et ponctuel. La porte blindée installée est de très bonne qualité. Florian a pris le temps de tout expliquer et de vérifier que tout fonctionnait parfaitement. Rapport qualité-prix imbattable.",
    service: 'Blindage de porte',
  },
  {
    name: 'Sophie D.',
    location: 'Arles',
    stars: 5,
    date: 'il y a 3 semaines',
    text: "Service rapide et efficace lors d'une urgence absolue — porte claquée en sortant les poubelles ! Florian était là en 20 minutes, discret et professionnel. Tarif très correct pour un samedi matin. Merci !",
    service: "Ouverture d'urgence",
  },
  {
    name: 'Marc T.',
    location: 'Uzès',
    stars: 5,
    date: 'il y a 2 mois',
    text: "J'ai fait appel à ETS Van Beveren pour la réparation et le remplacement du moteur de mon volet roulant. Travail très soigné, délai respecté et prix conforme au devis. Artisan sérieux, je n'hésiterai pas à le rappeler.",
    service: 'Volet roulant',
  },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="fill-gold text-gold" />
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className="py-20 md:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-3">
            Ce que disent nos clients
          </p>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-navy section-title mb-6">
            Ils nous font confiance
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto mt-6">
            Plus de 500 clients satisfaits dans toute la région. Découvrez leurs avis
            vérifiés sur notre service.
          </p>
        </div>

        {/* Rating summary */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <div className="bg-navy text-white rounded-3xl px-8 py-5 text-center">
            <div className="font-display font-black text-5xl text-gold mb-1">5.0</div>
            <Stars count={5} />
            <p className="text-white/60 text-xs mt-1">Note moyenne</p>
          </div>
          <div className="flex flex-col gap-2">
            {[5, 4, 3, 2, 1].map((n) => (
              <div key={n} className="flex items-center gap-2">
                <span className="text-xs text-gray-500 w-4">{n}</span>
                <Star size={10} className={n >= 4 ? 'fill-gold text-gold' : 'text-gray-300'} />
                <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gold rounded-full"
                    style={{ width: n === 5 ? '95%' : n === 4 ? '5%' : '0%' }}
                  />
                </div>
              </div>
            ))}
            <p className="text-xs text-gray-500 mt-1">Basé sur 500+ avis vérifiés</p>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="testimonial-card bg-white rounded-3xl p-6 border border-gray-100 flex flex-col"
            >
              {/* Quote icon */}
              <Quote size={32} className="text-gold/30 mb-3" />

              {/* Stars + date */}
              <div className="flex items-center justify-between mb-4">
                <Stars count={t.stars} />
                <span className="text-gray-400 text-xs">{t.date}</span>
              </div>

              {/* Text */}
              <p className="text-gray-700 text-sm leading-relaxed flex-1 mb-5 italic">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Service badge */}
              <div className="mb-4">
                <span className="inline-block bg-cream text-gold text-xs font-semibold px-3 py-1 rounded-full border border-gold/20">
                  {t.service}
                </span>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className="w-9 h-9 bg-navy rounded-full flex items-center justify-center text-gold font-bold text-sm font-display shrink-0">
                  {t.name[0]}
                </div>
                <div>
                  <p className="text-navy font-bold text-sm">{t.name}</p>
                  <p className="text-gray-400 text-xs flex items-center gap-1">
                    📍 {t.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
