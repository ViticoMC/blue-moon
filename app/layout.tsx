import type { Metadata } from 'next'
import { GeistSans, GeistMono } from 'geist/font'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Blue Moon Studio',
    template: '%s | Blue Moon Studio',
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
            "name": "Blue Moon Studio",
            "image": "https://blue-moon-snowy.vercel.app/og-image.jpg",
            "description": "Estudio profesional de perforaciones corporales con más de 10 años de experiencia",
            "url": "https://blue-moon-snowy.vercel.app",
            "telephone": "+53 58951203",

            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Cerro , Ciudad Habana",
              "addressLocality": "Ciudad Habana",
              "postalCode": "",
              "addressCountry": "CU"
            },
            "priceRange": "$$",
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.8",
              "reviewCount": "500"
            },
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                "opens": "10:00",
                "closes": "17:00"
              }
            ],
            "sameAs": [
              "https://www.facebook.com/piercing.lisandro",
              "https://www.instagram.com/piercing_lisandro/",
              "https://wa.me/5358951203"
            ]
          })
        }} />

        {/* Schema Markup - Organization */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Blue Moon Studio",
            "url": "https://blue-moon-snowy.vercel.app",
            "logo": "https://blue-moon-snowy.vercel.app/logo.png",
            "image": "https://blue-moon-snowy.vercel.app/og-image.jpg",
            "sameAs": [
              "https://www.facebook.com/piercing.lisandro",
              "https://www.instagram.com/piercing_lisandro/",
              "https://wa.me/5358951203"
            ]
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
                "item": "https://blue-moon-snowy.vercel.app"
              }
            ]
          })
        }} />
      </head>

      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
