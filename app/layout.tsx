import type { Metadata } from 'next'
import { GeistSans, GeistMono } from 'geist/font'
import { QueryProvider } from '@/components/query-provider'
import {
  SITE_URL,
  SITE_NAME,
  SITE_DESCRIPTION,
  PHONE_DISPLAY,
  PHONE_INTL,
  ADDRESS,
  ADDRESS_LOCALITY,
  ADDRESS_COUNTRY,
  HOURS,
  SOCIAL,
} from '@/lib/site'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} - ${'Perforaciones Corporales Profesionales'}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: ['piercing', 'perforaciones corporales', 'body art', 'estudio piercing', 'joyería corporal', 'piercing la habana', 'estudio de piercing'],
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <head>
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="google-site-verification" content="CiX_NM8s5PFxOHH1Vx0GcxfUlq9fgSPWUg4Kr6gjVyY" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0a0a0a" />

        {/* Schema Markup - LocalBusiness */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "@id": `${SITE_URL}/#localbusiness`,
            "name": SITE_NAME,
            "image": `${SITE_URL}/opengraph-image`,
            "logo": `${SITE_URL}/logo.png`,
            "description": SITE_DESCRIPTION,
            "url": SITE_URL,
            "telephone": `+${PHONE_INTL}`,
            "priceRange": "$$",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": ADDRESS.split(",")[0],
              "addressLocality": ADDRESS_LOCALITY,
              "postalCode": "",
              "addressCountry": ADDRESS_COUNTRY,
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.8",
              "reviewCount": "500",
            },
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                "opens": HOURS.opens,
                "closes": HOURS.closes,
              },
            ],
            "sameAs": [SOCIAL.facebook, SOCIAL.instagram, SOCIAL.whatsapp],
          })
        }} />

        {/* Schema Markup - Organization */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": `${SITE_URL}/#organization`,
            "name": SITE_NAME,
            "url": SITE_URL,
            "logo": `${SITE_URL}/logo.png`,
            "image": `${SITE_URL}/opengraph-image`,
            "sameAs": [SOCIAL.facebook, SOCIAL.instagram, SOCIAL.whatsapp],
          })
        }} />

        {/* Schema Markup - BreadcrumbList */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Inicio",
                "item": SITE_URL,
              },
            ],
          })
        }} />
      </head>

      <body className="font-sans antialiased">
        <QueryProvider>
          {children}
        </QueryProvider>
      </body>
    </html>
  )
}
