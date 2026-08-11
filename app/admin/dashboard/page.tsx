"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Wrench, Package, Image, ChartBar, ArrowRight } from "@phosphor-icons/react"
import { checkSession } from "@/lib/check-session"
import { PageHeader } from "@/components/admin/page-header"
import { StatCard } from "@/components/admin/stat-card"

interface Stats {
  services: number
  products: number
  photos: number
}

const actionCards = [
  {
    href: "/admin/servicios",
    title: "Servicios",
    description:
      "Administra los servicios de perforación que ofreces. Agrega, edita o elimina servicios.",
    icon: Wrench,
    accent: "text-violet-400",
    box: "bg-violet-500/10 border-violet-500/20",
    getCount: (s: Stats) => s.services,
    countLabel: "servicios registrados",
  },
  {
    href: "/admin/productos",
    title: "Productos",
    description:
      "Administra los piercings y productos que vendes. Control de inventario y precios.",
    icon: Package,
    accent: "text-sky-400",
    box: "bg-sky-500/10 border-sky-500/20",
    getCount: (s: Stats) => s.products,
    countLabel: "productos disponibles",
  },
  {
    href: "/admin/galeria",
    title: "Galería",
    description:
      "Administra las fotos de trabajos realizados. Muestra tu portafolio profesional.",
    icon: Image,
    accent: "text-amber-400",
    box: "bg-amber-500/10 border-amber-500/20",
    getCount: (s: Stats) => s.photos,
    countLabel: "fotos en galería",
  },
]

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats>({ services: 0, products: 0, photos: 0 })
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    loadStats()
  }, [])

  useEffect(() => {
    const check = async () => {
      const isAuth = await checkSession()
      if (!isAuth) {
        router.push("/admin/login")
      }
    }

    check()
  }, [router])

  const loadStats = async () => {
    try {
      const [servicesRes, productsRes, galleryRes] = await Promise.all([
        fetch("/api/services"),
        fetch("/api/products"),
        fetch("/api/gallery"),
      ])

      const [services, products, gallery] = await Promise.all([
        servicesRes.json(),
        productsRes.json(),
        galleryRes.json(),
      ])

      setStats({
        services: services.length || 0,
        products: products.length || 0,
        photos: gallery.length || 0,
      })
    } catch (error) {
      console.error("Error loading stats:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="h-4 w-40 bg-zinc-800/60 rounded-full animate-pulse" />
        <div className="h-10 w-72 bg-zinc-800/60 rounded-lg animate-pulse" />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 rounded-2xl bg-zinc-900/50 border border-white/[0.06] animate-pulse" />
          ))}
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-52 rounded-2xl bg-zinc-900/50 border border-white/[0.06] animate-pulse" />
          ))}
        </div>
      </div>
    )
  }

  const total = stats.services + stats.products + stats.photos

  return (
    <>
      <PageHeader
        eyebrow="Panel de control"
        title="Panel de Administración"
        description="Gestiona el contenido de Blue Moon Studio: servicios, productos y galería de trabajos."
      />

      {/* Stats */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        <StatCard
          icon={Wrench}
          label="Servicios activos"
          value={stats.services}
          accent="violet"
        />
        <StatCard
          icon={Package}
          label="Productos disponibles"
          value={stats.products}
          accent="sky"
        />
        <StatCard
          icon={Image}
          label="Fotos publicadas"
          value={stats.photos}
          accent="amber"
        />
        <StatCard
          icon={ChartBar}
          label="Elementos totales"
          value={total}
          accent="emerald"
        />
      </div>

      {/* Acciones */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {actionCards.map((card) => (
          <div
            key={card.href}
            className="group relative flex flex-col rounded-2xl bg-zinc-900/50 border border-white/[0.06] backdrop-blur-xl p-6 transition-all duration-500 hover:border-violet-500/25 hover:bg-zinc-900/70 hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-11 h-11 rounded-xl border flex items-center justify-center ${card.box}`}>
                <card.icon className={`w-5 h-5 ${card.accent}`} weight="fill" />
              </div>
              <h3 className="text-lg font-semibold text-white tracking-tight">
                {card.title}
              </h3>
            </div>
            <p className="text-sm text-zinc-400 leading-relaxed mb-5 flex-1">
              {card.description}
            </p>
            <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
              <p className="text-sm text-zinc-500">
                <strong className="text-white font-semibold">
                  {card.getCount(stats)}
                </strong>{" "}
                {card.countLabel}
              </p>
              <Link href={card.href}>
                <Button
                  size="sm"
                  className="rounded-full bg-white/[0.05] border border-white/10 text-zinc-300 hover:bg-violet-600 hover:border-violet-600 hover:text-white transition-all group-hover:bg-violet-600 group-hover:border-violet-600 group-hover:text-white"
                >
                  Gestionar
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
