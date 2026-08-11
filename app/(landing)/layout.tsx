import type { Metadata } from 'next'
import { Navbar } from "@/components/navbar"
import { MotionProvider } from "@/components/motion-provider"

export const metadata: Metadata = {
  metadataBase: new URL('https://blue-moon-snowy.vercel.app'),
  title: 'Blue Moon Studio - Perforaciones Corporales Profesionales',
  description: 'Estudio profesional de perforaciones corporales con más de 10 años de experiencia. Máximos estándares de higiene y seguridad. Ubicado en la ciudad.',
  keywords: ['piercing', 'perforaciones corporales', 'body art', 'estudio piercing', 'joyería corporal'],
  authors: [{ name: 'Blue Moon Studio' }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://blue-moon-snowy.vercel.app',
    siteName: 'Blue Moon Studio',
    title: 'Blue Moon Studio - Perforaciones Corporales Profesionales',
    description: 'Estudio profesional de perforaciones corporales con los más altos estándares de calidad y seguridad.',
    images: [
      {
        url: 'https://blue-moon-snowy.vercel.app/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Blue Moon Studio',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blue Moon Studio - Perforaciones Corporales Profesionales',
    description: 'Estudio profesional de perforaciones corporales con máximos estándares de seguridad.',
    images: ['https://blue-moon-snowy.vercel.app/og-image.jpg'],
    creator: '@bluemoonstudio',
  },
  alternates: {
    canonical: 'https://blue-moon-snowy.vercel.app',
  },
}

export default function LandingLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <MotionProvider>
      <Navbar />
      <div className="noise-overlay" />
      {children}
    </MotionProvider>
  )
}
