import { MapPin, Navigation } from 'lucide-react'

const zones = [
  {
    dept: 'Gard (30)',
    color: 'border-t-gold',
    cities: [
      'Nîmes', 'Uzès', 'Pont du Gard', 'Alès', 'Bagnols-sur-Cèze',
      'Beaucaire', 'Saint-Gilles', 'Le Grau-du-Roi', 'Aigues-Mortes', 'Sommières',
    ],
  },
  {
    dept: 'Vaucluse (84)',
    color: 'border-t-blue-400',
    cities: [
      'Avignon', 'Orange', 'Carpentras', 'Apt', 'Cavaillon',
      'Sorgues', 'Isle-sur-la-Sorgue', 'Pertuis', 'Bollène',
    ],
  },
  {
    dept: 'Bouches-du-Rhône (13)',
    color: 'border-t-emerald-400',
    cities: [
      'Arles', 'Tarascon', 'Saint-Martin-de-Crau', 'Istres',
      'Salon-de-Provence', 'Martigues', 'Châteaurenard',
    ],
  },
  {
    dept: 'Hérault (34)',
    color: 'border-t-purple-400',
    cities: [
      'Montpellier', 'Lunel', 'Mauguio', 'Palavas-les-Flots',
      'Sète', 'Frontignan', 'Béziers',
    ],
  },
]

export default function Zones() {
  return (
    <section id="zones" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-3">
            Notre couverture
          </p>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-navy section-title mb-6">
            Zone d'intervention
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto mt-6">
            Nous intervenons dans un rayon de <strong>30 km autour de Nîmes</strong>, couvrant
            4 départements et plus de 50 villes de la région Sud.
          </p>
        </div>

        {/* Visual map placeholder */}
        <div className="relative bg-cream rounded-3xl border-2 border-dashed border-gold/30 p-8 mb-12 flex flex-col sm:flex-row items-center justify-center gap-6 min-h-[160px]">
          <div className="flex items-center justify-center w-16 h-16 bg-gold/15 rounded-2xl">
            <Navigation size={32} className="text-gold" />
          </div>
          <div className="text-center sm:text-left">
            <h3 className="font-display font-bold text-2xl text-navy mb-2">
              Nîmes — Centre d'intervention
            </h3>
            <p className="text-gray-600">
              Situés à Nîmes, avec accès rapide à l'A9, nous couvrons tout le pourtour
              de Nîmes à Avignon en passant par Arles et Uzès.
            </p>
          </div>
          <div className="sm:ml-auto shrink-0 grid grid-cols-2 gap-3">
            {['Nîmes', 'Avignon', 'Arles', 'Uzès'].map((city) => (
              <div
                key={city}
                className="flex items-center gap-1.5 bg-navy text-white text-xs font-semibold px-3 py-1.5 rounded-full"
              >
                <MapPin size={10} className="text-gold" />
                {city}
              </div>
            ))}
          </div>
        </div>

        {/* Department cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {zones.map(({ dept, color, cities }) => (
            <div
              key={dept}
              className={`bg-cream rounded-2xl p-6 border-t-4 ${color} border border-gray-100 border-t-4 hover:shadow-lg transition-shadow`}
            >
              <h3 className="font-display font-bold text-lg text-navy mb-4 flex items-center gap-2">
                <MapPin size={16} className="text-gold shrink-0" />
                {dept}
              </h3>
              <ul className="space-y-1.5">
                {cities.map((city) => (
                  <li key={city} className="text-gray-600 text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-gold rounded-full shrink-0" />
                    {city}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="mt-10 text-center bg-navy rounded-2xl p-6">
          <p className="text-white/80 text-sm">
            Votre ville ne figure pas dans la liste ?{' '}
            <a href="tel:0611742058" className="text-gold font-bold hover:underline">
              Appelez-nous au 06 11 74 20 58
            </a>{' '}
            — nous intervenons souvent au-delà de notre zone habituelle selon les besoins.
          </p>
        </div>
      </div>
    </section>
  )
}
