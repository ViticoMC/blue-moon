"use client"

import dynamic from "next/dynamic"
import { LazySection } from "@/components/lazy-section"

const ServicesSection = dynamic(() => import("@/components/services-section"), {
  ssr: false,
})
const ProductSection = dynamic(() => import("@/components/product-section"), {
  ssr: false,
})
const GallerySection = dynamic(() => import("@/components/gallery-section"), {
  ssr: false,
})

export function ServicesSkeleton() {
  return (
    <div className="relative py-24 md:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-900/30 to-zinc-950" />
      <div className="relative container mx-auto px-4">
        <div className="h-4 w-32 mx-auto mb-6 bg-zinc-800/60 rounded-full" />
        <div className="h-10 w-72 mx-auto mb-4 bg-zinc-800/60 rounded-lg" />
        <div className="h-5 w-96 max-w-full mx-auto mb-16 bg-zinc-800/60 rounded" />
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
      </div>
    </div>
  )
}

export function ProductsSkeleton() {
  return (
    <div className="relative py-24 md:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-900/20 to-zinc-950" />
      <div className="relative container mx-auto px-4">
        <div className="h-4 w-32 mx-auto mb-6 bg-zinc-800/60 rounded-full" />
        <div className="h-10 w-72 mx-auto mb-4 bg-zinc-800/60 rounded-lg" />
        <div className="h-5 w-96 max-w-full mx-auto mb-16 bg-zinc-800/60 rounded" />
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
      </div>
    </div>
  )
}

export function GallerySkeleton() {
  return (
    <div className="relative py-24 md:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-900/30 to-zinc-950" />
      <div className="relative container mx-auto px-4">
        <div className="h-4 w-32 mx-auto mb-6 bg-zinc-800/60 rounded-full" />
        <div className="h-10 w-72 mx-auto mb-4 bg-zinc-800/60 rounded-lg" />
        <div className="h-5 w-96 max-w-full mx-auto mb-16 bg-zinc-800/60 rounded" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className={`glass-card aspect-[3/4] animate-pulse ${i === 1 ? "col-span-2 row-span-2" : ""}`} />
          ))}
        </div>
      </div>
    </div>
  )
}

export function LazySections() {
  return (
    <>
      <LazySection id="servicios" fallback={<ServicesSkeleton />}>
        <ServicesSection />
      </LazySection>
      <LazySection id="productos" fallback={<ProductsSkeleton />}>
        <ProductSection />
      </LazySection>
      <LazySection id="galeria" fallback={<GallerySkeleton />}>
        <GallerySection />
      </LazySection>
    </>
  )
}