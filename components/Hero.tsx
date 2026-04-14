import { Phone, ChevronDown, Shield, Clock, CheckCircle, Star, ArrowRight } from 'lucide-react'
import Image from 'next/image'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center bg-navy overflow-hidden">
      {/* Decorative background shapes */}
      <div className="absolute inset-0 z-0">
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(#c9a84c 1px, transparent 1px), linear-gradient(90deg, #c9a84c 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        {/* Glow circles */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-gold/6 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/3 w-[400px] h-[400px] rounded-full bg-gold/4 blur-[100px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 sm:pt-36 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* ── Left / text column ── */}
          <div className="text-center lg:text-left">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-gold/12 border border-gold/30 text-gold-light px-4 py-2 rounded-full text-xs sm:text-sm font-semibold mb-6 backdrop-blur-sm">
              <Star size={13} className="fill-gold text-gold shrink-0" />
              Artisan certifié CAP • 12 ans d'expérience • N°1 région Sud
            </div>

            {/* H1 */}
            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white leading-[1.1] mb-5">
              Serrurier
              <br />
              d'urgence
              <br />
              <span className="text-gold">24h/24 & 7j/7</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg lg:text-xl text-slate-300 mb-3 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Intervention rapide sur{' '}
              <span className="text-white font-semibold">
                Nîmes, Avignon, Arles, Uzès
              </span>{' '}
              et toute la région Gard, Hérault, Vaucluse, Bouches-du-Rhône.
            </p>
            <p className="text-sm text-gold font-semibold mb-8">
              Devis gratuit • Prix annoncé avant intervention • Sans mauvaise surprise
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-10">
              <a
                href="tel:0611742058"
                className="group flex items-center justify-center gap-3 bg-gold hover:bg-gold-light text-navy font-black text-lg sm:text-xl px-7 py-4 rounded-2xl transition-all duration-300 hover:scale-105 phone-pulse shadow-2xl shadow-gold/30"
              >
                <Phone size={20} className="group-hover:rotate-12 transition-transform shrink-0" />
                06 11 74 20 58
              </a>
              <a
                href="#contact"
                className="flex items-center justify-center gap-2 bg-white/8 hover:bg-white/15 text-white font-bold text-base sm:text-lg px-7 py-4 rounded-2xl border border-white/20 hover:border-gold/40 transition-all duration-300"
              >
                Devis gratuit
                <ArrowRight size={18} className="shrink-0" />
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 sm:gap-6">
              {[
                { icon: Clock, text: 'Intervention 30 min' },
                { icon: Shield, text: 'Certifié CAP' },
                { icon: CheckCircle, text: 'Devis gratuit' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-slate-400">
                  <Icon size={16} className="text-gold shrink-0" />
                  <span className="text-sm font-medium">{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right / image column ── */}
          <div className="relative hidden lg:flex items-center justify-center">
            {/* Outer glow ring */}
            <div className="absolute w-[460px] h-[460px] rounded-full border border-gold/15 animate-pulse-slow" />
            <div className="absolute w-[520px] h-[520px] rounded-full border border-gold/8" />

            {/* Main image frame */}
            <div className="relative w-[400px] h-[500px] rounded-[2.5rem] overflow-hidden border-2 border-gold/30 shadow-[0_0_80px_rgba(201,168,76,0.15)]">
              <Image
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop"
                alt="Serrurier professionnel au travail"
                fill
                className="object-cover"
                priority
              />
              {/* Inner overlay — bottom fade only */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-navy/10" />
            </div>

            {/* Floating card — top left */}
            <div className="absolute -left-6 top-16 bg-white rounded-2xl shadow-2xl px-5 py-4 max-w-[190px]">
              <div className="flex items-center gap-2 mb-1">
                {'★★★★★'.split('').map((s, i) => (
                  <span key={i} className="text-gold text-sm">{s}</span>
                ))}
              </div>
              <p className="text-navy font-bold text-sm leading-tight">Note 5/5</p>
              <p className="text-gray-400 text-xs">500+ clients satisfaits</p>
            </div>

            {/* Floating card — bottom right */}
            <div className="absolute -right-4 bottom-20 bg-navy-light border border-gold/25 rounded-2xl shadow-2xl px-5 py-4">
              <p className="text-gold font-black font-display text-3xl leading-none">30'</p>
              <p className="text-white text-xs font-medium mt-1">Intervention moyenne</p>
            </div>
          </div>
        </div>

        {/* Stats strip — full width under content */}
        <div className="mt-14 grid grid-cols-3 sm:grid-cols-3 gap-3 sm:gap-6 max-w-2xl mx-auto lg:mx-0">
          {[
            { value: '12+', label: "ans d'expérience" },
            { value: '4', label: 'départements' },
            { value: '24/7', label: 'disponible' },
          ].map(({ value, label }) => (
            <div
              key={label}
              className="bg-white/6 border border-white/10 rounded-2xl p-4 text-center"
            >
              <div className="font-display font-black text-2xl sm:text-3xl text-gold mb-0.5">
                {value}
              </div>
              <div className="text-slate-400 text-xs font-medium">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="relative z-10 flex justify-center pb-8 animate-bounce">
        <a
          href="#services"
          className="flex flex-col items-center gap-1 text-white/30 hover:text-gold transition-colors group"
        >
          <span className="text-xs font-medium">Découvrir</span>
          <ChevronDown size={22} />
        </a>
      </div>
    </section>
  )
}
