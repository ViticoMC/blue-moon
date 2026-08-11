"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { SignIn, User, LockKey, ArrowUpRight } from "@phosphor-icons/react"
import { BrandLogo } from "@/components/brand-logo"
import Link from "next/link"

export default function LoginPage() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      })

      const data = await response.json()

      if (response.ok) {
        router.push("/admin/dashboard")
        router.refresh()
      } else {
        setError(data.error || "Error al iniciar sesión")
      }
    } catch (error) {
      console.error("Error de login:", error)
      setError("Error de conexión")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative min-h-screen bg-zinc-950 flex items-center justify-center p-4 overflow-hidden">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-violet-600/[0.08] blur-[120px]" />
        <div className="absolute -bottom-40 -right-32 w-[480px] h-[480px] rounded-full bg-amber-500/[0.05] blur-[120px]" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[300px] h-[300px] rounded-full bg-violet-500/5 blur-[80px]" />
      </div>

      <div className="relative w-full max-w-md">
        <div className="rounded-[1.75rem] bg-zinc-900/40 border border-white/[0.06] backdrop-blur-2xl p-1.5">
          <div className="rounded-[calc(1.75rem-0.375rem)] bg-zinc-950/80 border border-white/[0.06] p-8 md:p-10">
            {/* Brand */}
            <div className="flex flex-col items-center text-center mb-8">
              <BrandLogo className="w-14 h-14 rounded-2xl mb-4" />
              <p className="text-white font-bold text-lg tracking-tight">BLUE MOON</p>
              <p className="text-[10px] uppercase tracking-[0.3em] text-violet-400 font-medium mt-1">
                Panel de Administración
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="username" className="text-zinc-300">
                  Usuario
                </Label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <Input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Ingresa tu usuario"
                    required
                    className="h-12 bg-white/[0.04] border-white/10 text-white placeholder:text-zinc-600 pl-10 rounded-xl focus-visible:ring-violet-500/50"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-zinc-300">
                  Contraseña
                </Label>
                <div className="relative">
                  <LockKey className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Ingresa tu contraseña"
                    required
                    className="h-12 bg-white/[0.04] border-white/10 text-white placeholder:text-zinc-600 pl-10 rounded-xl focus-visible:ring-violet-500/50"
                  />
                </div>
              </div>

              {error && (
                <Alert
                  variant="destructive"
                  className="bg-red-950/40 border-red-500/30 text-red-300"
                >
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button
                type="submit"
                className="w-full h-12 rounded-full bg-violet-600 hover:bg-violet-500 text-white text-base font-medium shadow-[0_4px_20px_rgba(139,92,246,0.3)] active:scale-[0.98] transition-all"
                disabled={loading}
              >
                {loading ? (
                  "Iniciando sesión..."
                ) : (
                  <>
                    <SignIn className="w-5 h-5" weight="bold" />
                    Iniciar Sesión
                  </>
                )}
              </Button>
            </form>

            <div className="mt-8 pt-6 border-t border-white/[0.06] text-center">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-300 transition-colors"
              >
                Volver al sitio
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
