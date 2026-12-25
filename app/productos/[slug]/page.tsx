import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { database } from "@/lib/db-vercel"
import type { Product } from "@/lib/db-vercel"
import { slugFor, idFromSlug } from "@/lib/slugify"
import { getOptimizedImageUrlFromUrl } from "@/lib/cloudinary"
import { SITE_URL, SITE_NAME, PHONE_DISPLAY, waLink, waMessageForProduct } from "@/lib/site"
import { formatPrice } from "@/lib/currency"
import { toBaseCurrency } from "@/lib/exchange-rate"

export const dynamic = "force-dynamic"

async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const id = idFromSlug(slug)
  if (id === null) return undefined
  try {
    const products = await database.getProducts()
    const found = products.find(
      (p) => p.id === id && slugFor(p.nombre, p.id) === slug
    )
    return found ?? (products.some((p) => p.id === id) ? products.find((p) => p.id === id) : undefined)
  } catch {
    return undefined
  }
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const product = await getProductBySlug(params.slug)
  if (!product) return {}
  const title = product.material
    ? `${product.nombre} ${product.material}`
    : product.nombre
  const priceUsd = await toBaseCurrency(product.price, product.currency)
  const displayPrice = formatPrice(priceUsd, "USD")
  const description = product.description
    ? `${product.description.slice(0, 150)}... Precio: ${displayPrice}. Disponible en ${SITE_NAME}, La Habana.`
    : `Joyería ${product.nombre}${product.material ? ` en ${product.material}` : ""} para piercing. Precio: ${displayPrice}. ${SITE_NAME}, La Habana.`
  return {
    title,
    description,
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: `${SITE_URL}/productos/${params.slug}`,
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
      canonical: `${SITE_URL}/productos/${params.slug}`,
    },
  }
}

export default async function ProductDetailPage({
  params,
}: {
  params: { slug: string }
}) {
  const product = await getProductBySlug(params.slug)
  if (!product) notFound()

  const imgUrl = product.img_url
    ? getOptimizedImageUrlFromUrl(product.img_url, { width: 800, height: 800 })
    : undefined
  const priceUsd = await toBaseCurrency(product.price, product.currency)

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.material
      ? `${product.nombre} ${product.material}`
      : product.nombre,
    description: product.description,
    image: imgUrl,
    material: product.material,
    url: `${SITE_URL}/productos/${params.slug}`,
    brand: { "@type": "Brand", name: SITE_NAME },
    offers: {
      "@type": "Offer",
      price: priceUsd,
      priceCurrency: "USD",
      url: `${SITE_URL}/productos/${params.slug}`,
      availability: "https://schema.org/InStock",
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
          href="/#productos"
          className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-10 group"
        >
          <svg viewBox="0 0 256 256" className="w-5 h-5 transition-transform group-hover:-translate-x-1" fill="currentColor" aria-hidden="true">
            <path d="M228.49,131.49a12,12,0,0,1-17,0L136,56.48V208a12,12,0,0,1-24,0V56.48L44.44,131.51a12,12,0,0,1-17-17l80-80a12,12,0,0,1,17,0l80,80A12,12,0,0,1,228.49,131.49Z" />
          </svg>
          Volver a Productos
        </Link>

        <div className="glass-card rounded-[1.75rem] overflow-hidden">
          <div className="grid md:grid-cols-2 gap-0">
            {imgUrl && (
              <div className="relative h-64 md:h-full min-h-[300px] bg-zinc-900/60">
                <Image
                  src={imgUrl}
                  alt={product.nombre}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-scale-down"
                />
              </div>
            )}

            <div className="p-8 md:p-10">
              <div className="flex items-center gap-2 mb-4">
                <svg viewBox="0 0 256 256" className="w-5 h-5 text-amber-400" fill="currentColor" aria-hidden="true">
                  <path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z" />
                </svg>
                <span className="text-sm tracking-widest uppercase text-zinc-500">Producto</span>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
                {product.nombre}
              </h1>

              {product.material && (
                <div className="flex items-center gap-2 mb-6">
                  <svg viewBox="0 0 256 256" className="w-4 h-4 text-zinc-400" fill="currentColor" aria-hidden="true">
                    <path d="M239.18,85.82a15.89,15.89,0,0,0-4.22-15.32L192,30.7a16.06,16.06,0,0,0-22.63,0L40,160a15.86,15.86,0,0,0-4.7,11.3V208a16,16,0,0,0,16,16H176a8,8,0,0,0,0-16H96L224.49,94.92,224,92.16A15.94,15.94,0,0,0,239.18,85.82ZM205.66,73.36l-31.71-31.72,15.9-15.9a16.06,16.06,0,0,1,22.63,0L222.63,51.1a16.28,16.28,0,0,1,0,22.72ZM169.4,41.6l.79.79-106.51,62-31.72-31.72Z" />
                  </svg>
                  <span className="inline-block text-sm px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300">
                    {product.material}
                  </span>
                </div>
              )}

              {product.description && (
                <p className="text-zinc-300 leading-relaxed mb-8 whitespace-pre-line">
                  {product.description}
                </p>
              )}

              <div className="text-4xl font-bold gradient-text mb-10">
                {formatPrice(priceUsd, "USD")}
              </div>

              <a
                href={waLink(waMessageForProduct(product.nombre))}
                target="_blank"
                rel="noopener noreferrer"
                className="magnetic-btn-gold inline-flex items-center gap-3 w-full justify-center text-base group/btn"
              >
                <svg viewBox="0 0 256 256" className="w-5 h-5 text-amber-300" fill="currentColor" aria-hidden="true">
                  <path d="M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,103,64a40,40,0,0,0-40,40,88,88,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84Zm-23,31.59a64,64,0,0,1-64-64A24,24,0,0,1,126.79,85.7l12.43,24.86-12.24,18.37a8,8,0,0,0-.3,8.5,56.45,56.45,0,0,0,21.79,21.79,8,8,0,0,0,8.5-.3l18.37-12.24,24.86,12.43A24,24,0,0,1,164.56,176.43Z" />
                </svg>
                Preguntar disponibilidad
              </a>

              <p className="text-center text-zinc-500 text-xs mt-6">
                {SITE_NAME} · Calzada del Cerro, La Habana · {PHONE_DISPLAY}
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}