"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useState } from "react"
import {
  Gauge,
  Wrench,
  Package,
  Image,
  SignOut,
  ArrowUpRight,
  List,
} from "@phosphor-icons/react"
import { BrandLogo } from "@/components/brand-logo"
import { cn } from "@/lib/utils"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"

const navItems = [
  { href: "/admin/dashboard", label: "Dashboard", icon: Gauge },
  { href: "/admin/servicios", label: "Servicios", icon: Wrench },
  { href: "/admin/productos", label: "Productos", icon: Package },
  { href: "/admin/galeria", label: "Galería", icon: Image },
]

function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3 px-5">
      <BrandLogo className="w-9 h-9 rounded-xl" />
      {!compact && (
        <div className="leading-tight">
          <p className="text-white font-bold tracking-tight text-sm">BLUE MOON</p>
          <p className="text-[10px] uppercase tracking-[0.25em] text-violet-400 font-medium">
            Studio · Admin
          </p>
        </div>
      )}
    </div>
  )
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [mobileOpen, setMobileOpen] = useState(false)

  if (pathname === "/admin/login") return <>{children}</>

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" })
    } catch (error) {
      console.error("Error al cerrar sesión:", error)
    }
    router.push("/")
    router.refresh()
  }

  const NavLinks = ({ onNavigate }: { onNavigate?: () => void }) => (
    <nav className="flex-1 space-y-1 px-3 mt-6">
      {navItems.map((item) => {
        const active = pathname === item.href
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-300",
              active
                ? "bg-white/[0.07] text-white"
                : "text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.03]"
            )}
          >
            <item.icon
              className={cn(
                "w-5 h-5 shrink-0",
                active ? "text-violet-400" : "text-zinc-500"
              )}
              weight={active ? "fill" : "regular"}
            />
            <span>{item.label}</span>
            {active && (
              <span className="absolute right-3 w-1.5 h-1.5 rounded-full bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.8)]" />
            )}
          </Link>
        )
      })}
    </nav>
  )

  const SidebarFooter = () => (
    <div className="px-3 pb-6 space-y-1">
      <Link
        href="/"
        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.03] transition-all duration-300"
      >
        <ArrowUpRight className="w-5 h-5 text-zinc-500" />
        Ver sitio web
      </Link>
      <button
        onClick={handleLogout}
        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-zinc-400 hover:text-red-400 hover:bg-red-500/[0.06] transition-all duration-300"
      >
        <SignOut className="w-5 h-5" />
        Cerrar sesión
      </button>
    </div>
  )

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Ambient glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-violet-600/[0.07] blur-[120px]" />
        <div className="absolute -bottom-40 -right-32 w-[480px] h-[480px] rounded-full bg-amber-500/[0.04] blur-[120px]" />
      </div>

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex fixed inset-y-0 left-0 w-64 flex-col border-r border-white/[0.06] bg-zinc-950/80 backdrop-blur-2xl z-40">
        <div className="h-16 flex items-center border-b border-white/[0.06]">
          <BrandMark />
        </div>
        <NavLinks />
        <div className="border-t border-white/[0.06] pt-4 mt-4">
          <SidebarFooter />
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="lg:hidden fixed top-0 inset-x-0 z-40 h-16 flex items-center justify-between border-b border-white/[0.06] bg-zinc-950/80 backdrop-blur-2xl px-4">
        <BrandMark compact />
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <button
              aria-label="Abrir menú"
              className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-zinc-300"
            >
              <List className="w-5 h-5" />
            </button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72 bg-zinc-950/95 border-r border-white/[0.06] p-0 flex flex-col">
            <div className="h-16 flex items-center border-b border-white/[0.06]">
              <BrandMark />
            </div>
            <NavLinks onNavigate={() => setMobileOpen(false)} />
            <div className="border-t border-white/[0.06] pt-4 mt-4">
              <SidebarFooter />
            </div>
          </SheetContent>
        </Sheet>
      </header>

      {/* Content */}
      <main className="relative lg:pl-64 pt-16 lg:pt-0 min-h-screen">
        <div className="relative container max-w-6xl px-4 md:px-8 py-8 md:py-12">
          {children}
        </div>
      </main>
    </div>
  )
}
