import { MetadataRoute } from 'next'
import { database } from '@/lib/db-vercel'
import { slugFor } from '@/lib/slugify'

const baseUrl = 'https://blue-moon-snowy.vercel.app'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
  ]

  try {
    const services = await database.getServices()
    for (const service of services) {
      entries.push({
        url: `${baseUrl}/servicios/${slugFor(service.name, service.id)}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.7,
      })
    }
  } catch {
    console.error("⚠️ No se pudo agregar servicios al sitemap")
  }

  try {
    const products = await database.getProducts()
    for (const product of products) {
      entries.push({
        url: `${baseUrl}/productos/${slugFor(product.nombre, product.id)}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.7,
      })
    }
  } catch {
    console.error("⚠️ No se pudo agregar productos al sitemap")
  }

  return entries
}