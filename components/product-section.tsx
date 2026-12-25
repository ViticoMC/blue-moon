"use client"
import { useQuery } from "@tanstack/react-query"
import Image from "next/image"
import Link from "next/link"
import { FadeInOnScroll, ScaleInOnScroll } from "@/components/scroll-animations"
import { Sparkle } from "@phosphor-icons/react"
import { getOptimizedImageUrlFromUrl } from "@/lib/cloudinary"
import { slugFor } from "@/lib/slugify"
import { formatPrice } from "@/lib/currency"

interface Product {
  id: number;
  nombre: string;
  description: string;
  price: number;
  priceUsd: number;
  currency: string;
  img_url?: string;
  material: string;
}

const materialColors: Record<string, string> = {
  "Titanio": "bg-zinc-700 text-zinc-200",
  "Acero Quirurgico": "bg-slate-700 text-slate-200",
  "Oro 14k": "bg-amber-500/20 text-amber-300 border-amber-500/30",
  "Oro 18k": "bg-amber-500/20 text-amber-300 border-amber-500/30",
  "Oro Rosa 14k": "bg-rose-500/20 text-rose-300 border-rose-500/30",
  "Plata 925": "bg-gray-600 text-gray-200",
  "Niobio": "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
  "Titanio con Cristal": "bg-violet-500/20 text-violet-300 border-violet-500/30",
}

export default function ProductSection() {
    const { data: products = [] as Product[], isLoading, isError } = useQuery<Product[]>({
      queryKey: ["products"],
      queryFn: async () => {
        const response = await fetch("/api/products")
        if (!response.ok) throw new Error("Error al cargar productos")
        return response.json()
      },
    })

  return (
    <section className="relative py-24 md:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-900/20 to-zinc-950" />
      <div className="absolute top-1/3 left-0 w-[300px] h-[300px] rounded-full bg-amber-500/5 blur-[100px]" />

      <div className="relative container mx-auto px-4">
        <FadeInOnScroll>
          <div className="flex items-center gap-3 justify-center mb-4">
            <Sparkle className="w-5 h-5 text-amber-400" weight="fill" />
            <span className="text-sm tracking-widest uppercase text-zinc-500">Productos</span>
          </div>
          <h2 className="section-title text-center mb-4">
            Nuestros <span className="gradient-text">Productos</span>
          </h2>
          <p className="section-subtitle text-center mx-auto mb-16">
            Joyería de la más alta calidad para tu piercing
          </p>
        </FadeInOnScroll>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {products.map((product, index) => (
            <ScaleInOnScroll
              key={product.id}
              delay={index * 0.06}
            >
              <div className="rounded-[1.75rem] bg-white/[0.02] border border-white/[0.06] p-1.5">
                <div className="group relative overflow-hidden rounded-[calc(1.75rem-0.375rem)] bg-zinc-900/60 border border-white/[0.06] transition-all duration-500 hover:border-violet-500/30">
                {product.img_url && (
                  <Link href={`/productos/${slugFor(product.nombre, product.id)}`} className="block relative h-44 overflow-hidden">
                    <Image
                      src={getOptimizedImageUrlFromUrl(product.img_url, { width: 400, height: 352, crop: "fill" })}
                      alt={product.nombre}
                      width={200}
                      height={200}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-scale-down bg-zinc-900/60 transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/60 via-transparent to-transparent" />
                  </Link>
                )}
                <div className="p-4">
                  <h3 className="font-semibold text-white mb-2 group-hover:text-violet-400 transition-colors">
                    <Link href={`/productos/${slugFor(product.nombre, product.id)}`}>
                      {product.nombre}
                    </Link>
                  </h3>
                  <span className={`inline-block text-xs px-2 py-0.5 rounded-full border ${materialColors[product.material] || "bg-zinc-700 text-zinc-300"} mb-2`}>
                    {product.material}
                  </span>
                  <p className="text-sm text-zinc-400 mb-3 leading-relaxed">{product.description}</p>
                  <div className="text-lg font-bold gradient-text">
                    {formatPrice(product.priceUsd, "USD")}
                  </div>
                </div>
                </div>
              </div>
            </ScaleInOnScroll>
          ))}
        </div>

        {products.length === 0 && !isLoading && (
          <div className="text-center text-zinc-500 py-16">
            <p className="text-xl">No hay productos disponibles</p>
          </div>
        )}

        {isLoading && (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="glass-card p-4 animate-pulse">
                <div className="h-44 bg-zinc-800 rounded-lg mb-3" />
                <div className="h-5 bg-zinc-800 rounded w-3/4 mb-2" />
                <div className="h-3 bg-zinc-800 rounded w-1/2 mb-3" />
                <div className="h-4 bg-zinc-800 rounded w-1/3" />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
