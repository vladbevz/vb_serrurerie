import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '600', '700', '800', '900'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'VB Serrurerie | Serrurier 24h/24 — Nîmes, Avignon, Arles, Uzès',
  description:
    "ETS Van Beveren — Artisan serrurier certifié CAP avec 12 ans d'expérience. Dépannage d'urgence 24h/24 7j/7 sur Nîmes, Avignon, Arles, Uzès et toute la région Gard, Hérault, Vaucluse.",
  keywords:
    'serrurier nîmes, serrurier avignon, serrurier arles, serrurier urgence, serrurerie gard, blindage porte, vitrerie, volet roulant, portail électrique, dépannage 24h',
  openGraph: {
    title: 'VB Serrurerie | Serrurier 24h/24',
    description: "Artisan certifié CAP, 12 ans d'expérience. Intervention rapide partout dans le Gard.",
    locale: 'fr_FR',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} font-body antialiased bg-white text-navy`}>
        {children}
      </body>
    </html>
  )
}
