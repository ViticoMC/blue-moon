"use client"

import Image from "next/image"
import { m, useReducedMotion } from "motion/react"
import { Star, ShieldCheck, Users, ClockAfternoon } from "@phosphor-icons/react"
import { FadeInOnScroll, SlideInFromLeft, SlideInFromRight } from "@/components/scroll-animations"

const stats = [
  { icon: ClockAfternoon, value: "10+", label: "Años de experiencia" },
  { icon: Users, value: "500+", label: "Clientes satisfechos" },
  // { icon: Star, value: "4.8", label: "Calificación" },
  { icon: ShieldCheck, value: "100%", label: "Esterilización" },
]

export function AboutSection() {
  return (
    <section id="nosotros" className="relative py-24 md:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-900/50 to-zinc-950" />

      <div className="relative container mx-auto px-4">
        <FadeInOnScroll>
          <h2 className="section-title text-center mb-4">
            <span className="gradient-text">Quiénes</span>{" "}
            <span className="text-white">Somos</span>
          </h2>
          <p className="section-subtitle text-center mx-auto mb-16">
            Expertos en arte corporal con una pasión innegable por la perfección y la seguridad
          </p>
        </FadeInOnScroll>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <SlideInFromLeft>
            <div className="relative">
              <div className="relative z-10 rounded-2xl overflow-hidden glass-card">
                <div className="relative h-[400px]">
                  <Image
                    src="/hero.jpg"
                    alt="Blue Moon Studio"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-4 -right-4 w-48 h-48 rounded-2xl bg-violet-600/20 blur-[60px]" />
              <div className="absolute -top-4 -left-4 w-32 h-32 rounded-2xl bg-amber-500/10 blur-[40px]" />
            </div>
          </SlideInFromLeft>

          <SlideInFromRight>
            <div className="space-y-6">
              <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                Expertos en{" "}
                <span className="gradient-text">Arte Corporal</span>
              </h3>
              <p className="text-zinc-400 leading-relaxed text-lg">
                Con más de 10 años de experiencia, somos especialistas en
                perforaciones corporales de todo tipo. Nuestro estudio cuenta
                con las más estrictas medidas de higiene y seguridad,
                utilizando únicamente materiales de grado médico y técnicas
                profesionales.
              </p>
              <p className="text-zinc-400 leading-relaxed">
                Nos especializamos en crear experiencias seguras y cómodas para
                nuestros clientes. Tu seguridad y satisfacción son nuestra
                prioridad número uno.
              </p>
              <div className="flex items-center gap-2 pt-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-amber-400" weight="fill" />
                ))}
                <span className="text-zinc-300 ml-2 font-medium">
                  +500 clientes satisfechos
                </span>
              </div>
            </div>
          </SlideInFromRight>
        </div>

        {/* Stats grid */}
        <div className="flex flex-col md:flex-row justify-between md:gap-7 gap-3">
          {stats.map((stat, i) => (
            <m.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="glass-card-hover p-6 md:p-8 text-center group flex-1"
            >
              <stat.icon className="w-8 h-8 mx-auto mb-4 text-violet-400 group-hover:text-violet-300 transition-colors" weight="fill" />
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-zinc-500">{stat.label}</div>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  )
}
