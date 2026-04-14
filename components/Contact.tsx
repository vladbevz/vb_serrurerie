'use client'

import { useState } from 'react'
import { Phone, Mail, Clock, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react'

const services = [
  "Ouverture de porte d'urgence",
  'Remplacement de serrure',
  'Blindage de porte',
  'Vitrerie',
  'Volet roulant',
  'Portail électrique',
  'Autre',
]

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {
      // Replace YOUR_FORM_ID with your Formspree form ID (https://formspree.io)
      const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('success')
        setForm({ name: '', phone: '', email: '', service: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-3">
            Prendre contact
          </p>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-navy section-title mb-6">
            Demandez votre devis gratuit
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto mt-6">
            Urgence ou demande de devis, Florian vous répond rapidement.
            Remplissez le formulaire ou appelez directement.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 items-start">

          {/* Info column */}
          <div className="lg:col-span-2 space-y-6">

            {/* Phone CTA - Primary */}
            <div className="bg-gold rounded-3xl p-7 text-navy">
              <p className="font-semibold text-sm uppercase tracking-widest mb-2 text-navy/70">
                URGENCE 24h/24
              </p>
              <a
                href="tel:0611742058"
                className="flex items-center gap-3 font-display font-black text-3xl hover:text-navy-light transition-colors"
              >
                <Phone size={28} />
                06 11 74 20 58
              </a>
              <p className="text-navy/70 text-sm mt-3 font-medium">
                Appelez directement pour une intervention immédiate. Florian décroche 24h/24.
              </p>
            </div>

            {/* Contact details */}
            <div className="bg-cream rounded-3xl p-7 space-y-5">
              <h3 className="font-display font-bold text-xl text-navy mb-4">Coordonnées</h3>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gold/15 rounded-xl flex items-center justify-center shrink-0">
                  <Phone size={18} className="text-gold" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-0.5">Téléphone</p>
                  <a href="tel:0423400828" className="text-navy font-semibold hover:text-gold transition-colors">
                    04 23 40 08 28
                  </a>
                  <br />
                  <a href="tel:0611742058" className="text-navy font-semibold hover:text-gold transition-colors">
                    06 11 74 20 58
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gold/15 rounded-xl flex items-center justify-center shrink-0">
                  <Mail size={18} className="text-gold" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-0.5">Email</p>
                  <a
                    href="mailto:Vbserrurierdepannage@gmail.com"
                    className="text-navy font-semibold hover:text-gold transition-colors text-sm break-all"
                  >
                    Vbserrurierdepannage@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gold/15 rounded-xl flex items-center justify-center shrink-0">
                  <Clock size={18} className="text-gold" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-0.5">Disponibilité</p>
                  <p className="text-navy font-semibold">24h/24 — 7j/7</p>
                  <p className="text-gray-500 text-sm">Dimanches et jours fériés inclus</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gold/15 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-gold" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-0.5">Zone</p>
                  <p className="text-navy font-semibold">Gard, Hérault, Vaucluse</p>
                  <p className="text-gray-500 text-sm">Bouches-du-Rhône • 30 km autour de Nîmes</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form column */}
          <div className="lg:col-span-3">
            {status === 'success' ? (
              <div className="bg-emerald-50 border-2 border-emerald-200 rounded-3xl p-12 text-center">
                <CheckCircle size={56} className="text-emerald-500 mx-auto mb-4" />
                <h3 className="font-display font-bold text-2xl text-navy mb-2">Message envoyé !</h3>
                <p className="text-gray-600">
                  Florian a bien reçu votre demande et vous contactera dans les plus brefs délais.
                  Pour une urgence, appelez directement le{' '}
                  <a href="tel:0611742058" className="text-gold font-bold">06 11 74 20 58</a>.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-6 text-gold font-semibold hover:underline text-sm"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-cream rounded-3xl p-7 sm:p-10 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-navy mb-2">
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Jean Dupont"
                      className="form-input w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-navy placeholder-gray-400 text-sm transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-navy mb-2">
                      Téléphone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="06 XX XX XX XX"
                      className="form-input w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-navy placeholder-gray-400 text-sm transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-navy mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="jean@exemple.fr"
                    className="form-input w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-navy placeholder-gray-400 text-sm transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-navy mb-2">
                    Type de prestation *
                  </label>
                  <select
                    name="service"
                    required
                    value={form.service}
                    onChange={handleChange}
                    className="form-input w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-navy text-sm transition-all appearance-none cursor-pointer"
                  >
                    <option value="">Sélectionnez un service...</option>
                    {services.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-navy mb-2">
                    Message / Description du problème
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Décrivez votre situation ou votre besoin..."
                    className="form-input w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-navy placeholder-gray-400 text-sm transition-all resize-none"
                  />
                </div>

                {status === 'error' && (
                  <div className="flex items-center gap-2 text-red-600 bg-red-50 rounded-xl px-4 py-3 text-sm">
                    <AlertCircle size={16} />
                    Une erreur s'est produite. Veuillez réessayer ou appeler directement.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full flex items-center justify-center gap-3 bg-navy hover:bg-navy-light disabled:opacity-70 text-white font-bold text-lg py-4 rounded-2xl transition-all duration-300 hover:scale-[1.02] shadow-xl shadow-navy/20"
                >
                  {status === 'loading' ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      Envoyer ma demande de devis
                    </>
                  )}
                </button>

                <p className="text-center text-gray-400 text-xs">
                  Vos données sont confidentielles et ne seront jamais partagées.
                  <br />
                  Pour une urgence, appelez directement le{' '}
                  <a href="tel:0611742058" className="text-gold font-bold">06 11 74 20 58</a>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
