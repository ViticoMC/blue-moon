"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { m, useReducedMotion } from "motion/react"
import { ArrowDown, Sparkle, ArrowRight, WhatsappLogo } from "@phosphor-icons/react"

export function HeroSection() {
  const ref = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) return
    let raf = 0

    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const el = ref.current
        if (!el) return
        const rect = el.getBoundingClientRect()
        const heroHeight = rect.height || window.innerHeight
        const progress = Math.min(Math.max(-rect.top / heroHeight, 0), 1)

        if (bgRef.current) {
          bgRef.current.style.transform = `translate3d(0, ${progress * 25
            }%, 0) scale(${1 + progress * 0.1})`
        }
        if (contentRef.current) {
          contentRef.current.style.opacity = String(Math.max(1 - progress / 0.8, 0))
        }
      })
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [reduce])

  return (
    <section
      id="inicio"
      ref={ref}
      className="relative h-[100dvh] flex items-center justify-center overflow-hidden"
    >
      {/* Parallax background */}
      <div ref={bgRef} className="absolute inset-0 will-change-transform">
        <Image
          src="/hero-main.webp"
          alt="Blue Moon Studio"
          fill
          priority
          className="object-cover"
        />
      </div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/70 via-zinc-950/50 to-zinc-950" />
      <div className="absolute inset-0 bg-gradient-to-r from-violet-950/30 to-transparent" />

      {/* Subtle radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-violet-600/10 blur-[120px]" />

      {/* Content */}
      <div ref={contentRef} className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <m.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-4"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-zinc-300">
            <Sparkle className="w-3.5 h-3.5 text-violet-400" weight="fill" />
            Estudio Profesional de Piercing
          </span>
        </m.div>

        <m.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-none mb-6"
        >
          <span className="gradient-text">BLUE MOON</span>
          <br />
          <span className="text-white">STUDIO</span>
        </m.h1>

        <m.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-xl text-zinc-300 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Arte corporal profesional con los más altos estándares de calidad y seguridad
        </m.p>

        <m.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <a
            href="#servicios"
            className="magnetic-btn-primary inline-flex items-center gap-3 group/btn"
          >
            Ver Servicios
            <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:scale-105">
              <ArrowRight className="w-4 h-4" weight="bold" />
            </span>
          </a>
          <a
            href="https://wa.me/5358951203"
            target="_blank"
            rel="noopener noreferrer"
            className="magnetic-btn-gold inline-flex items-center gap-3 group/btn"
          >
            Agenda tu Cita
            <span className="w-8 h-8 rounded-full bg-amber-400/20 flex items-center justify-center transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:scale-105">
              <WhatsappLogo className="w-4 h-4 text-amber-300" weight="fill" />
            </span>
          </a>
        </m.div>
      </div>

      {/* Scroll indicator */}
      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="scroll-indicator"
      >
        {/* <span className="text-xs tracking-widest uppercase text-zinc-500">Scroll</span> */}
        <ArrowDown className="w-4 h-4" />
      </m.div>
    </section>
  )
}