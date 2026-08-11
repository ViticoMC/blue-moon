"use client"
import { useState, useEffect } from "react"
import { FadeInOnScroll, ScaleInOnScroll } from "@/components/scroll-animations"
import { ImageModal } from "@/components/image-modal"
import { Sparkle } from "@phosphor-icons/react"
import { getOptimizedImageUrlFromUrl } from "@/lib/cloudinary"

interface GalleryItem {
  id: number;
  img_url: string;
  fecha: Date;
  description: string;
}

export default function GallerySection() {
const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

    useEffect(() => {
      fetchGallery();
    }, []);

    const fetchGallery = async () => {
      try {
        const response = await fetch("/api/gallery");
        if (response.ok) {
          const data = await response.json();
          setGallery(data);
        } else {
          setError("Error al cargar Galeria");
        }
      } catch (error) {
        setError("Error al cargar galería");
      } finally {
        setLoading(false);
      }
    };

  return (
    <section className="relative py-24 md:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-900/30 to-zinc-950" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-violet-600/5 blur-[120px]" />

      <div className="relative container mx-auto px-4">
        <FadeInOnScroll>
          <div className="flex items-center gap-3 justify-center mb-4">
            <Sparkle className="w-5 h-5 text-violet-400" weight="fill" />
            <span className="text-sm tracking-widest uppercase text-zinc-500">Galería</span>
          </div>
          <h2 className="section-title text-center mb-4">
            Galería de <span className="gradient-text">Trabajos</span>
          </h2>
          <p className="section-subtitle text-center mx-auto mb-16">
            Conoce algunos de nuestros mejores trabajos
          </p>
        </FadeInOnScroll>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {gallery.map((photo, index) => (
            <ScaleInOnScroll key={photo.id} delay={index * 0.05} className={index === 0 ? "col-span-2 row-span-2" : ""}>
              <div className="relative group rounded-2xl overflow-hidden glass-card cursor-pointer">
                <ImageModal
                  src={getOptimizedImageUrlFromUrl(photo.img_url, { width: 480 })}
                  alt={photo.description}
                  className="w-full h-64 md:h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="pointer-events-none absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {photo.description && (
                    <p className="text-white text-sm truncate">{photo.description}</p>
                  )}
                  <p className="text-zinc-400 text-xs">{new Date(photo.fecha).toLocaleDateString()}</p>
                </div>
              </div>
            </ScaleInOnScroll>
          ))}
        </div>

        {gallery.length === 0 && !loading && (
          <div className="text-center text-zinc-500 py-16">
            <p className="text-xl">No hay fotos disponibles</p>
          </div>
        )}

        {loading && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="glass-card aspect-[3/4] animate-pulse" />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
