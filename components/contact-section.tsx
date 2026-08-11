"use client"

import { m, useReducedMotion } from "motion/react"
import { MapPin, Phone, EnvelopeSimple, Clock, WhatsappLogo, InstagramLogo, FacebookLogo } from "@phosphor-icons/react"
import { FadeInOnScroll, SlideInFromLeft, SlideInFromRight } from "@/components/scroll-animations"
import Link from "next/link"

const contactInfo = [
  {
    icon: MapPin,
    title: "Dirección",
    content: "Calzada del cerro / monasterio y Churruca, #2061\nPunto de referencia: pediátrico del cerro (Las católicas)",
    href: null,
  },
  {
    icon: Phone,
    title: "Teléfono / WhatsApp",
    content: "+53 58951203",
    href: "https://wa.me/5358951203",
  },
  // {
  //   icon: EnvelopeSimple,
  //   title: "Email",
  //   content: "info@bluemoonstudio.com",
  //   href: "mailto:info@bluemoonstudio.com",
  // },
  {
    icon: Clock,
    title: "Horarios",
    content: "Lun - Dom: 10:00 AM - 5:00 PM",
    href: null,
  },
]

export function ContactSection() {
  return (
    <section id="contacto" className="relative py-24 md:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-900/40 to-zinc-950" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-amber-500/5 blur-[100px]" />

      <div className="relative container mx-auto px-4">
        <FadeInOnScroll>
          <h2 className="section-title text-center mb-4">
            <span className="gradient-text">Contacto</span>
          </h2>
          <p className="section-subtitle text-center mx-auto mb-16">
            Estamos aquí para resolver todas tus dudas
          </p>
        </FadeInOnScroll>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <SlideInFromLeft>
            <div className="space-y-8">
              {contactInfo.map((item, i) => (
                <m.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center shrink-0 group-hover:bg-violet-500/20 transition-colors">
                    <item.icon className="w-5 h-5 text-violet-400" weight="fill" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">{item.title}</h3>
                    {item.href ? (
                      <Link
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="text-zinc-400 hover:text-violet-400 transition-colors"
                      >
                        {item.content}
                      </Link>
                    ) : (
                      <p className="text-zinc-400 whitespace-pre-line">{item.content}</p>
                    )}
                  </div>
                </m.div>
              ))}

              {/* Social */}
              <div className="flex gap-3 pt-4">
                <a
                  href="https://www.facebook.com/piercing.lisandro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-zinc-800/50 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-700/50 transition-all"
                >
                  <FacebookLogo className="w-5 h-5" weight="fill" />
                </a>
                <a
                  href="https://www.instagram.com/piercing_lisandro/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-zinc-800/50 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-700/50 transition-all"
                >
                  <InstagramLogo className="w-5 h-5" weight="fill" />
                </a>
                <a
                  href="https://wa.me/5358951203"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 hover:bg-green-500/20 transition-all"
                >
                  <WhatsappLogo className="w-5 h-5" weight="fill" />
                </a>
              </div>
            </div>
          </SlideInFromLeft>

          <SlideInFromRight>
            <div className="glass-card p-8 md:p-10 gradient-border">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                ¿Listo para tu próximo{" "}
                <span className="gradient-text">piercing</span>?
              </h3>
              <p className="text-zinc-400 mb-8 leading-relaxed">
                Contáctanos para agendar una cita o resolver cualquier duda.
                Nuestro equipo estará encantado de ayudarte a elegir el
                piercing perfecto para ti.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <div className="w-10 h-10 rounded-lg bg-violet-500/10 flex items-center justify-center shrink-0">
                    <span className="text-violet-400 text-lg font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-white mb-1">Consulta Gratuita</h4>
                    <p className="text-sm text-zinc-400">Te asesoramos sin costo sobre el mejor tipo de piercing para ti</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center shrink-0">
                    <span className="text-amber-400 text-lg font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-white mb-1">Garantía de Calidad</h4>
                    <p className="text-sm text-zinc-400">Todos nuestros trabajos incluyen garantía y seguimiento post-piercing</p>
                  </div>
                </div>
              </div>

              <a
                href="https://wa.me/5358951203"
                target="_blank"
                rel="noopener noreferrer"
                className="magnetic-btn-gold inline-flex items-center justify-center gap-3 w-full text-base group/btn"
              >
                Agenda tu Cita por WhatsApp
                <span className="w-8 h-8 rounded-full bg-amber-400/20 flex items-center justify-center transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:scale-105">
                  <WhatsappLogo className="w-4 h-4 text-amber-300" weight="fill" />
                </span>
              </a>
            </div>
          </SlideInFromRight>
        </div>
      </div>
    </section>
  )
}
