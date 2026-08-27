import type { Metadata } from 'next'
import { Navbar } from "@/components/navbar"
import { MotionProvider } from "@/components/motion-provider"
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "@/lib/site"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${SITE_NAME} - ${'Perforaciones Corporales Profesionales'}`,
  description: SITE_DESCRIPTION,
  keywords: ['piercing', 'perforaciones corporales', 'body art', 'estudio piercing', 'joyería corporal'],
  authors: [{ name: SITE_NAME }],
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
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} - ${'Perforaciones Corporales Profesionales'}`,
    description: SITE_DESCRIPTION,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} - ${'Perforaciones Corporales Profesionales'}`,
    description: SITE_DESCRIPTION,
    images: ['/opengraph-image'],
  },
  alternates: {
    canonical: SITE_URL,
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
