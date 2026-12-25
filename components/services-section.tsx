"use client"

import Image from "next/image"
import Link from "next/link"
import { useQuery } from "@tanstack/react-query"
import { FadeInOnScroll, ScaleInOnScroll } from "@/components/scroll-animations"
import { Sparkle } from "@phosphor-icons/react"
import { getOptimizedImageUrlFromUrl } from "@/lib/cloudinary"
import { slugFor } from "@/lib/slugify"
import { formatPrice } from "@/lib/currency"

interface Service {
  id: number
  name: string
  description: string
  price: number
  priceUsd: number
  currency: string
  img_url?: string
}

export default function ServicesSection() {
  const { data: services = [] as Service[], isLoading, isError } = useQuery<Service[]>({
    queryKey: ["services"],
    queryFn: async () => {
      const response = await fetch("/api/services")
      if (!response.ok) throw new Error("Error al cargar servicios")
      return response.json()
    },
  })

  return (
    <section className="relative py-24 md:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-900/30 to-zinc-950" />
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full bg-violet-600/5 blur-[100px]" />

      <div className="relative container mx-auto px-4">
        <FadeInOnScroll>
          <div className="flex items-center gap-3 justify-center mb-4">
            <Sparkle className="w-5 h-5 text-violet-400" weight="fill" />
            <span className="text-sm tracking-widest uppercase text-zinc-500">Servicios</span>
          </div>
          <h2 className="section-title text-center mb-4">
            Nuestros <span className="gradient-text">Servicios</span>
          </h2>
          <p className="section-subtitle text-center mx-auto mb-16">
            Perforaciones profesionales con los más altos estándares de calidad
          </p>
        </FadeInOnScroll>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ScaleInOnScroll
              key={service.id}
              delay={index * 0.08}
            >
              <div className="rounded-[1.75rem] bg-white/[0.02] border border-white/[0.06] p-1.5">
                <div className="group relative overflow-hidden rounded-[calc(1.75rem-0.375rem)] bg-zinc-900/60 border border-white/[0.06] transition-all duration-500 hover:border-violet-500/30">
                {service.img_url && (
                  <Link href={`/servicios/${slugFor(service.name, service.id)}`} className="block relative h-48 overflow-hidden">
                    <Image
                      src={getOptimizedImageUrlFromUrl(service.img_url, { width: 480, height: 288, crop: "fill" })}
                      alt={service.name}
                      width={400}
                      height={250}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-scale-down bg-zinc-900/60 transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-transparent to-transparent" />
                  </Link>
                )}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-violet-400 transition-colors">
                    <Link href={`/servicios/${slugFor(service.name, service.id)}`}>
                      {service.name}
                    </Link>
                  </h3>
                  <p className="text-zinc-400 mb-4 text-sm leading-relaxed">{service.description}</p>
                  <div className="text-2xl font-bold gradient-text">
                    {formatPrice(service.priceUsd, "USD")}
                  </div>
                </div>
                </div>
              </div>
            </ScaleInOnScroll>
          ))}
        </div>

        {services.length === 0 && !isLoading && (
          <div className="text-center text-zinc-500 py-16">
            <p className="text-xl">No hay servicios disponibles</p>
          </div>
        )}

        {isLoading && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="glass-card p-6 animate-pulse">
                <div className="h-48 bg-zinc-800 rounded-lg mb-4" />
                <div className="h-6 bg-zinc-800 rounded w-3/4 mb-3" />
                <div className="h-4 bg-zinc-800 rounded w-full mb-2" />
                <div className="h-4 bg-zinc-800 rounded w-1/2" />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
