import { UserCheck, DollarSign, Zap, ThumbsUp } from 'lucide-react'

const pillars = [
  {
    icon: UserCheck,
    title: 'Artisan local certifié',
    description:
      "Florian intervient personnellement, sans sous-traitant. Vous bénéficiez du savoir-faire d'un artisan CAP reconnu qui connaît la région et ses spécificités.",
    highlight: "Pas d'intermédiaire",
  },
  {
    icon: DollarSign,
    title: 'Prix 100% transparents',
    description:
      "Devis gratuit avant tout début de travaux. Tarif annoncé et accepté par vous avant intervention. Aucune mauvaise surprise sur la facture finale.",
    highlight: 'Devis gratuit',
  },
  {
    icon: Zap,
    title: 'Intervention ultra-rapide',
    description:
      "En situation d'urgence, chaque minute compte. Grâce à notre positionnement stratégique entre Nîmes et la A9, nous intervenons en 30 à 45 minutes en moyenne.",
    highlight: '30 min en moyenne',
  },
  {
    icon: ThumbsUp,
    title: 'Garantie satisfaction',
    description:
      "Toutes nos prestations sont couvertes par une garantie satisfaction. Pièces et main-d'œuvre garanties. Nous ne partons pas tant que vous n'êtes pas pleinement satisfait.",
    highlight: 'Garantie totale',
  },
]

export default function WhyUs() {
  return (
    <section className="py-20 md:py-28 bg-navy relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-3">
            Pourquoi nous choisir
          </p>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white section-title mb-6">
            La différence Van Beveren
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto mt-6">
            Nous ne sommes pas une plateforme nationale. Nous sommes un artisan local,
            engagé dans votre satisfaction depuis plus de 12 ans.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map(({ icon: Icon, title, description, highlight }) => (
            <div
              key={title}
              className="group bg-navy-light/60 border border-white/8 hover:border-gold/40 rounded-3xl p-7 transition-all duration-300 hover:bg-navy-mid/80 hover:-translate-y-1"
            >
              {/* Icon */}
              <div className="w-14 h-14 bg-gold/15 group-hover:bg-gold rounded-2xl flex items-center justify-center mb-5 transition-all duration-300">
                <Icon size={26} className="text-gold group-hover:text-navy transition-colors duration-300" />
              </div>

              {/* Highlight badge */}
              <div className="inline-block bg-gold/10 text-gold-light text-xs font-bold px-3 py-1 rounded-full mb-4 border border-gold/20">
                {highlight}
              </div>

              {/* Title */}
              <h3 className="font-display font-bold text-xl text-white mb-3">{title}</h3>

              {/* Description */}
              <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>

        {/* CTA banner */}
        <div className="mt-16 bg-gradient-to-r from-gold/20 to-gold-light/10 border border-gold/30 rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display font-bold text-2xl md:text-3xl text-white mb-2">
              Besoin d'un serrurier maintenant ?
            </h3>
            <p className="text-slate-400">
              Disponible maintenant • Intervention rapide • Devis gratuit
            </p>
          </div>
          <a
            href="tel:0611742058"
            className="shrink-0 flex items-center gap-3 bg-gold hover:bg-gold-light text-navy font-black text-xl px-8 py-5 rounded-2xl transition-all duration-300 hover:scale-105 phone-pulse whitespace-nowrap"
          >
            📞 06 11 74 20 58
          </a>
        </div>
      </div>
    </section>
  )
}
