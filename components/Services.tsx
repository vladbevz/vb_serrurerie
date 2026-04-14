import { Key, Lock, Shield, Square, Wind, Zap, ArrowRight, CheckCircle } from 'lucide-react'

const services = [
  {
    icon: Key,
    title: "Ouverture de porte d'urgence",
    description:
      "Bloqué dehors, clé cassée dans la serrure ou porte claquée ? Florian intervient en moins de 30 minutes pour vous permettre d'entrer sans endommager votre porte.",
    features: ['Toutes marques', 'Sans dommage garanti', 'Disponible 24h/24'],
  },
  {
    icon: Lock,
    title: 'Remplacement & installation de serrure',
    description:
      "Installation de serrures 3 à 7 points, cylindres haute sécurité, serrures encastrées ou en applique. Mise en conformité et amélioration de la sécurité de vos accès.",
    features: ['Serrures 3 à 7 points', 'Cylindres haute sécurité', 'Toutes normes'],
  },
  {
    icon: Shield,
    title: 'Blindage & sécurisation de porte',
    description:
      "Protégez votre domicile avec un blindage certifié. Pose d'angles anti-pince, garde de cylindre magnétique, protège-gonds et charnières renforcées.",
    features: ['Angles anti-pince', 'Cylindre magnétique', 'Gonds renforcés'],
  },
  {
    icon: Square,
    title: 'Vitrerie & vitrage',
    description:
      "Réparation et remplacement de vitres cassées suite à un cambriolage ou accident. Vitrage simple, double vitrage, vitrines commerciales. Intervention rapide.",
    features: ['Simple & double vitrage', 'Vitrines commerciales', 'Toutes dimensions'],
  },
  {
    icon: Wind,
    title: 'Volets roulants',
    description:
      "Dépannage, réparation et installation de volets roulants électriques ou manuels. Remplacement de lames, moteur, sangle, manivelle et télécommande.",
    features: ['Électriques & manuels', 'Remplacement moteur', 'Toutes marques'],
  },
  {
    icon: Zap,
    title: 'Portails électriques',
    description:
      "Installation et réparation de portails automatiques battants ou coulissants. Remplacement de moteur, vérin, télécommande et centrale de commande.",
    features: ['Battant & coulissant', 'Moteur & vérin', 'Télécommandes'],
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-3">
            Ce que nous faisons
          </p>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-navy section-title mb-6">
            Nos Services
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto mt-6">
            Du dépannage d'urgence à la sécurisation complète de votre domicile,
            ETS Van Beveren assure tous vos travaux de serrurerie avec soin et professionnalisme.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className="service-card bg-white rounded-3xl p-7 border border-gray-100 flex flex-col group cursor-default"
              >
                {/* Icon */}
                <div className="card-icon w-14 h-14 bg-cream rounded-2xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:bg-gold">
                  <Icon size={26} className="text-navy group-hover:text-navy transition-colors" />
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-xl text-navy mb-3 group-hover:text-gold transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed mb-5 flex-1">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-gray-700">
                      <CheckCircle size={14} className="text-gold shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Link */}
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-gold font-semibold text-sm group-hover:gap-3 transition-all"
                >
                  Demander un devis
                  <ArrowRight size={16} />
                </a>

                {/* Bottom accent */}
                <div className="h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-gold to-gold-light transition-all duration-500 mt-4 rounded" />
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-14">
          <a
            href="tel:0611742058"
            className="inline-flex items-center gap-3 bg-navy hover:bg-navy-light text-white font-bold text-lg px-10 py-5 rounded-2xl transition-all duration-300 hover:scale-105 shadow-xl shadow-navy/20"
          >
            Urgence ? Appelez maintenant →
          </a>
          <p className="text-gray-500 text-sm mt-3">Intervention 30 min • Devis gratuit avant travaux</p>
        </div>
      </div>
    </section>
  )
}
