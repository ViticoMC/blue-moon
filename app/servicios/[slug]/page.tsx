import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { database } from "@/lib/db-vercel"
import type { Service } from "@/lib/db-vercel"
import { slugFor, idFromSlug } from "@/lib/slugify"
import { getOptimizedImageUrlFromUrl } from "@/lib/cloudinary"
import { SITE_URL, SITE_NAME, PHONE_DISPLAY, waLink, waMessageForService } from "@/lib/site"

export const revalidate = 3600
export const dynamicParams = true

async function getServiceBySlug(slug: string): Promise<Service | undefined> {
  const id = idFromSlug(slug)
  if (id === null) return undefined
  try {
    const services = await database.getServices()
    const found = services.find(
      (s) => s.id === id && slugFor(s.name, s.id) === slug
    )
    return found ?? (services.some((s) => s.id === id) ? services.find((s) => s.id === id) : undefined)
  } catch {
    return undefined
  }
}

export async function generateStaticParams() {
  try {
    const services = await database.getServices()
    return services.map((s) => ({ slug: slugFor(s.name, s.id) }))
  } catch {
    return []
  }
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const service = await getServiceBySlug(params.slug)
  if (!service) return {}
  const title = `${service.name} - Piercing en La Habana`
  const description = service.descripcion
    ? `${service.descripcion.slice(0, 150)}... Precio: $${service.price}. Agenda tu cita en ${SITE_NAME}, La Habana.`
    : `Servicio de ${service.name} en ${SITE_NAME}. Precio: $${service.price}. Perforaciones profesionales en La Habana, Cuba.`
  return {
    title,
    description,
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: `${SITE_URL}/servicios/${params.slug}`,
      siteName: SITE_NAME,
      locale: "es_ES",
      type: "website",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: ["/opengraph-image"],
    },
    alternates: {
      canonical: `${SITE_URL}/servicios/${params.slug}`,
    },
  }
}

export default async function ServiceDetailPage({
  params,
}: {
  params: { slug: string }
}) {
  const service = await getServiceBySlug(params.slug)
  if (!service) notFound()

  const imgUrl = service.img_url
    ? getOptimizedImageUrlFromUrl(service.img_url, { width: 800, height: 600 })
    : undefined

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.descripcion,
    image: imgUrl,
    url: `${SITE_URL}/servicios/${params.slug}`,
    provider: {
      "@type": "LocalBusiness",
      name: SITE_NAME,
      telephone: `+${PHONE_DISPLAY.replace(/\D/g, "")}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "La Habana",
        addressCountry: "CU",
      },
    },
    offers: {
      "@type": "Offer",
      price: service.price,
      priceCurrency: "CUP",
      url: `${SITE_URL}/servicios/${params.slug}`,
    },
  }

  return (
    <main className="min-h-screen bg-zinc-950 pt-28 pb-24">
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-900/30 to-zinc-950 pointer-events-none" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="relative container mx-auto px-4 max-w-5xl">
        <Link
          href="/#servicios"
          className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-10 group"
        >
          <svg viewBox="0 0 256 256" className="w-5 h-5 transition-transform group-hover:-translate-x-1" fill="currentColor" aria-hidden="true">
            <path d="M228.49,131.49a12,12,0,0,1-17,0L136,56.48V208a12,12,0,0,1-24,0V56.48L44.44,131.51a12,12,0,0,1-17-17l80-80a12,12,0,0,1,17,0l80,80A12,12,0,0,1,228.49,131.49Z" />
          </svg>
          Volver a Servicios
        </Link>

        <div className="glass-card rounded-[1.75rem] overflow-hidden">
          {imgUrl && (
            <div className="relative h-64 md:h-96 bg-zinc-900/60">
              <Image
                src={imgUrl}
                alt={service.name}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 60vw"
                className="object-scale-down"
              />
            </div>
          )}

          <div className="p-8 md:p-12">
            <div className="flex items-center gap-2 mb-4">
              <svg viewBox="0 0 256 256" className="w-5 h-5 text-violet-400" fill="currentColor" aria-hidden="true">
                <path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z" />
              </svg>
              <span className="text-sm tracking-widest uppercase text-zinc-500">Servicio</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
              {service.name}
            </h1>

            {service.descripcion && (
              <p className="text-zinc-300 text-lg leading-relaxed mb-8 whitespace-pre-line">
                {service.descripcion}
              </p>
            )}

            <div className="flex items-center gap-4 mb-10">
              <span className="text-4xl font-bold gradient-text">${service.price}</span>
            </div>

            <div className="space-y-4 mb-10">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <svg viewBox="0 0 256 256" className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" fill="currentColor" aria-hidden="true">
                  <path d="M128,16a88.08,88.08,0,0,0-88,88c0,75.3,80,132.17,83.41,134.55a8,8,0,0,0,9.18,0C136,236.17,216,179.3,216,104A88.08,88.08,0,0,0,128,16Zm0,56a32,32,0,1,1-32,32A32,32,0,0,1,128,72Z" />
                </svg>
                <p className="text-sm text-zinc-400">
                  Calzada del Cerro, La Habana, Cuba
                </p>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <svg viewBox="0 0 256 256" className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" fill="currentColor" aria-hidden="true">
                  <path d="M128,24a104,104,0,1,0,104,104A104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" />
                </svg>
                <p className="text-sm text-zinc-400">Lun - Dom: 10:00 AM - 5:00 PM</p>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <svg viewBox="0 0 256 256" className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" fill="currentColor" aria-hidden="true">
                  <path d="M208,32H48A16,16,0,0,0,32,48v56c0,59.57,27.7,102.89,63.82,126.4A105,105,0,0,0,128,240a105,105,0,0,0,32.18-9.6C196.3,206.89,224,163.57,224,104V48A16,16,0,0,0,208,32ZM186.3,91.42l-64.36,64.38a8,8,0,0,1-11.32,0L66.35,111.53a8,8,0,0,1,11.31-11.31L117.6,139.6l58.68-58.68a8,8,0,1,1,11.32,11.32Z" />
                </svg>
                <p className="text-sm text-zinc-400">
                  Máximos estándares de higiene y seguridad. Más de 10 años de experiencia.
                </p>
              </div>
            </div>

            <a
              href={waLink(waMessageForService(service.name))}
              target="_blank"
              rel="noopener noreferrer"
              className="magnetic-btn-gold inline-flex items-center gap-3 w-full md:w-auto justify-center text-base group/btn"
            >
              <svg viewBox="0 0 256 256" className="w-5 h-5 text-amber-300" fill="currentColor" aria-hidden="true">
                <path d="M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,103,64a40,40,0,0,0-40,40,88,88,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84Zm-23,31.59a64,64,0,0,1-64-64A24,24,0,0,1,126.79,85.7l12.43,24.86-12.24,18.37a8,8,0,0,0-.3,8.5,56.45,56.45,0,0,0,21.79,21.79,8,8,0,0,0,8.5-.3l18.37-12.24,24.86,12.43A24,24,0,0,1,164.56,176.43Z" />
              </svg>
              Agenda tu cita por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}