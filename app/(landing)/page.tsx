import type { Metadata } from 'next'
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { LoginButton } from "@/components/login-button"
import { LazySections } from "@/components/lazy-sections"
import { ContactSection } from "@/components/contact-section"
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "@/lib/site"

export const metadata: Metadata = {
  title: "Piercing y Perforaciones Corporales en La Habana",
  description: SITE_DESCRIPTION,
  openGraph: {
    title: "Blue Moon Studio - Piercing y Perforaciones Corporales en La Habana",
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: 'es_ES',
    type: 'website',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Blue Moon Studio - Piercing y Perforaciones Corporales en La Habana",
    description: SITE_DESCRIPTION,
    images: ['/opengraph-image'],
  },
  alternates: {
    canonical: SITE_URL,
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
