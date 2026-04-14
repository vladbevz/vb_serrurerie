import { Phone, Mail, MapPin, Lock, ArrowRight } from 'lucide-react'

const servicesLinks = [
  "Ouverture de porte d'urgence",
  'Remplacement de serrure',
  'Blindage de porte',
  'Vitrerie',
  'Volets roulants',
  'Portails électriques',
]

const zonesLinks = [
  'Nîmes (30)',
  'Avignon (84)',
  'Arles (13)',
  'Uzès (30)',
  'Montpellier (34)',
  'Orange (84)',
]

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center">
                <Lock size={18} className="text-navy" />
              </div>
              <div>
                <div className="font-display font-bold text-xl text-white">VB Serrurerie</div>
                <div className="text-gold text-xs">ETS Van Beveren</div>
              </div>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Artisan serrurier certifié CAP avec 12 ans d'expérience. Dépannage d'urgence
              24h/24, 7j/7 sur Nîmes, Avignon, Arles, Uzès et toute la région Sud.
            </p>

            {/* Social proof */}
            <div className="bg-navy-light rounded-2xl p-4">
              <div className="flex items-center gap-1 mb-1">
                {'★★★★★'.split('').map((s, i) => (
                  <span key={i} className="text-gold text-sm">{s}</span>
                ))}
                <span className="text-white font-bold text-sm ml-1">5.0</span>
              </div>
              <p className="text-slate-400 text-xs">
                Meilleur serrurier de la région — 500+ avis vérifiés
              </p>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-bold text-base text-white mb-5 flex items-center gap-2">
              <span className="w-5 h-0.5 bg-gold inline-block" />
              Nos Services
            </h3>
            <ul className="space-y-2.5">
              {servicesLinks.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="flex items-center gap-2 text-slate-400 hover:text-gold text-sm transition-colors group"
                  >
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Zones */}
          <div>
            <h3 className="font-display font-bold text-base text-white mb-5 flex items-center gap-2">
              <span className="w-5 h-0.5 bg-gold inline-block" />
              Zones d'intervention
            </h3>
            <ul className="space-y-2.5">
              {zonesLinks.map((zone) => (
                <li key={zone}>
                  <a
                    href="#zones"
                    className="flex items-center gap-2 text-slate-400 hover:text-gold text-sm transition-colors group"
                  >
                    <MapPin size={11} className="text-gold/50 group-hover:text-gold shrink-0 transition-colors" />
                    {zone}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-bold text-base text-white mb-5 flex items-center gap-2">
              <span className="w-5 h-0.5 bg-gold inline-block" />
              Contact
            </h3>

            <div className="space-y-4">
              <a
                href="tel:0611742058"
                className="flex items-start gap-3 group"
              >
                <Phone size={16} className="text-gold mt-0.5 shrink-0" />
                <div>
                  <p className="text-white font-bold group-hover:text-gold transition-colors">
                    06 11 74 20 58
                  </p>
                  <p className="text-slate-500 text-xs">Urgence 24h/24</p>
                </div>
              </a>

              <a
                href="tel:0423400828"
                className="flex items-start gap-3 group"
              >
                <Phone size={16} className="text-gold mt-0.5 shrink-0" />
                <div>
                  <p className="text-white font-bold group-hover:text-gold transition-colors">
                    04 23 40 08 28
                  </p>
                  <p className="text-slate-500 text-xs">Standard</p>
                </div>
              </a>

              <a
                href="mailto:Vbserrurierdepannage@gmail.com"
                className="flex items-start gap-3 group"
              >
                <Mail size={16} className="text-gold mt-0.5 shrink-0" />
                <p className="text-slate-400 group-hover:text-gold text-sm transition-colors break-all">
                  Vbserrurierdepannage@gmail.com
                </p>
              </a>

              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
                <div>
                  <p className="text-slate-400 text-sm">Nîmes, Gard</p>
                  <p className="text-slate-500 text-xs">30 km autour de Nîmes</p>
                </div>
              </div>
            </div>

            {/* Emergency CTA */}
            <a
              href="tel:0611742058"
              className="mt-6 flex items-center justify-center gap-2 bg-gold hover:bg-gold-light text-navy font-bold text-sm py-3.5 px-5 rounded-xl transition-all duration-300 hover:scale-105"
            >
              <Phone size={15} />
              Appeler maintenant
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} ETS Van Beveren — VB Serrurerie. Tous droits réservés.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-gold transition-colors">Mentions légales</a>
            <a href="#" className="hover:text-gold transition-colors">Politique de confidentialité</a>
            <span className="text-gold font-semibold">SIRET : xxxxxxxxx</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
