import type { Metadata } from 'next'
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { LoginButton } from "@/components/login-button"
import { LazySections } from "@/components/lazy-sections"
import { ContactSection } from "@/components/contact-section"

export const metadata: Metadata = {
  title: 'Blue Moon Studio - Perforaciones Corporales Profesionales | Piercing',
  description: 'Estudio profesional de perforaciones corporales en español. Más de 10 años de experiencia, máximos estándares de higiene y seguridad. +500 clientes satisfechos.',
  openGraph: {
    title: 'Blue Moon Studio - Perforaciones Corporales Profesionales',
    description: 'Estudio profesional de perforaciones corporales con los más altos estándares de calidad y seguridad.',
    type: 'website',
  },
}

export default async function HomePage() {
  return (
    <div className="min-h-screen bg-zinc-950">
      <LoginButton />

      <HeroSection />
      <AboutSection />
      <LazySections />
      <ContactSection />

      {/* Footer */}
      <footer className="relative border-t border-white/[0.06] py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-lg font-semibold text-white mb-1 tracking-tight">BLUE MOON STUDIO</p>
          <p className="text-zinc-500 text-sm">© 2025 Todos los derechos reservados</p>
        </div>
      </footer>
    </div>
  )
}
