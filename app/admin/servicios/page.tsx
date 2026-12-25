"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { PencilSimple, Trash, Plus, CheckCircle } from "@phosphor-icons/react"
import Image from "next/image"
import { ImageUpload } from "@/components/image-upload"
import { deleteFromCloudinary, publicIdFromUrl, type CloudinaryUploadResult } from "@/lib/cloudinary"
import { checkSession } from "@/lib/check-session"
import { PageHeader } from "@/components/admin/page-header"
import { ConfirmDialog } from "@/components/admin/confirm-dialog"
import {
  formatPrice,
  normalizeCurrency,
  type CurrencyCode,
} from "@/lib/currency"

interface Service {
  id: number
  name: string
  description: string
  price: number
  currency: string
  img_url?: string
}

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingService, setEditingService] = useState<Service | null>(null)
  const [saving, setSaving] = useState(false)
  const router = useRouter()

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    currency: "USD" as CurrencyCode,
    img_url: "",
  })

  useEffect(() => {
    fetchServices()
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

  const fetchServices = async () => {
    try {
      const response = await fetch("/api/services")
      if (response.ok) {
        const data = await response.json()
        setServices(data)
      } else {
        setError("Error al cargar servicios")
      }
    } catch (error) {
      setError("Error de conexión")
    } finally {
      setLoading(false)
    }
  }

  const handleImageUpload = (result: CloudinaryUploadResult) => {
    setFormData((prev) => ({
      ...prev,
      img_url: result.secure_url,
    }))
    setSuccess("¡Imagen subida exitosamente!")
    setTimeout(() => setSuccess(""), 3000)
  }

  const handleImageError = (error: string) => {
    setError(error)
    setTimeout(() => setError(""), 5000)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError("")

    try {
      const serviceData = {
        name: formData.name,
        description: formData.description,
        price: Number.parseFloat(formData.price),
        currency: formData.currency,
        img_url: formData.img_url,
      }

      const url = editingService ? `/api/services/${editingService.id}` : "/api/services"
      const method = editingService ? "PUT" : "POST"

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(serviceData),
      })
      if (response.ok) {
        fetchServices()
        setIsDialogOpen(false)
        resetForm()
        setSuccess(editingService ? "¡Servicio actualizado!" : "¡Servicio creado!")
        setTimeout(() => setSuccess(""), 3000)
      } else {
        const errorData = await response.json()
        setError(errorData.error || "Error al guardar servicio")
      }
    } catch (error) {
      setError("Error de conexión")
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (service: Service) => {
    try {
      if (service.img_url && service.img_url.includes("cloudinary")) {
        const publicId = publicIdFromUrl(service.img_url)
        if (publicId) {
          await deleteFromCloudinary(publicId)
        }
      }

      const response = await fetch(`/api/services/${service.id}`, {
        method: "DELETE",
      })

      if (response.ok) {
        fetchServices()
        setSuccess("¡Servicio eliminado!")
        setTimeout(() => setSuccess(""), 3000)
      } else {
        setError("Error al eliminar servicio")
      }
    } catch (error) {
      setError("Error de conexión")
    }
  }

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      price: "",
      currency: "USD",
      img_url: "",
    })
    setEditingService(null)
  }

  const openEditDialog = (service: Service) => {
    setEditingService(service)
    setFormData({
      name: service.name,
      description: service.description,
      price: service.price.toString(),
      currency: normalizeCurrency(service.currency, "CUP"),
      img_url: service.img_url || "",
    })
    setIsDialogOpen(true)
  }

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="h-4 w-40 bg-zinc-800/60 rounded-full animate-pulse" />
        <div className="h-10 w-72 bg-zinc-800/60 rounded-lg animate-pulse" />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-64 rounded-2xl bg-zinc-900/50 border border-white/[0.06] animate-pulse" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <>
      <PageHeader
        eyebrow="Gestión"
        title="Gestión de Servicios"
        description="Agrega, edita o elimina los servicios de perforación que ofreces."
        actions={
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button
                onClick={resetForm}
                className="rounded-full bg-violet-600 hover:bg-violet-500 text-white shadow-[0_4px_20px_rgba(139,92,246,0.3)]"
              >
                <Plus className="w-4 h-4" weight="bold" />
                Nuevo Servicio
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-zinc-950/95 border-white/10 backdrop-blur-2xl">
              <DialogHeader>
                <DialogTitle className="text-white text-xl">
                  {editingService ? "Editar Servicio" : "Nuevo Servicio"}
                </DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="name" className="text-zinc-300">
                      Nombre del Servicio *
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Ej: Piercing de Oreja - Lóbulo"
                      required
                      className="bg-white/[0.04] border-white/10 text-white placeholder:text-zinc-600 focus-visible:ring-violet-500/50"
                    />
                  </div>
                  <div>
                    <Label htmlFor="price" className="text-zinc-300">
                      Precio ({formData.currency}) *
                    </Label>
                    <Input
                      id="price"
                      type="number"
                      step="0.01"
                      min="0"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      placeholder="25.00"
                      required
                      className="bg-white/[0.04] border-white/10 text-white placeholder:text-zinc-600 focus-visible:ring-violet-500/50"
                    />
                  </div>
                  <div>
                    <Label htmlFor="currency" className="text-zinc-300">
                      Moneda *
                    </Label>
                    <Select
                      value={formData.currency}
                      onValueChange={(value) =>
                        setFormData({
                          ...formData,
                          currency: value as CurrencyCode,
                        })
                      }
                    >
                      <SelectTrigger
                        id="currency"
                        className="bg-white/[0.04] border-white/10 text-white focus-visible:ring-violet-500/50"
                      >
                        <SelectValue placeholder="Selecciona una moneda" />
                      </SelectTrigger>
                      <SelectContent className="bg-zinc-950/95 border-white/10 text-white">
                        <SelectItem value="USD">USD - Dólar</SelectItem>
                        <SelectItem value="CUP">CUP - Peso cubano</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="description" className="text-zinc-300">
                    Descripción
                  </Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Describe el servicio, proceso, tiempo de cicatrización, etc."
                    rows={4}
                    className="bg-white/[0.04] border-white/10 text-white placeholder:text-zinc-600 focus-visible:ring-violet-500/50"
                  />
                </div>

                <ImageUpload
                  onUploadComplete={handleImageUpload}
                  onUploadError={handleImageError}
                  currentImageUrl={formData.img_url}
                  folder="blue-moon-studio/services"
                />

                <Button
                  type="submit"
                  className="w-full rounded-full bg-violet-600 hover:bg-violet-500 text-white"
                  disabled={saving}
                >
                  {saving ? "Guardando..." : editingService ? "Actualizar Servicio" : "Crear Servicio"}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        }
      />

      {/* Alertas */}
      {error && (
        <Alert variant="destructive" className="mb-6 bg-red-950/40 border-red-500/30 text-red-300">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {success && (
        <Alert className="mb-6 bg-emerald-950/40 border-emerald-500/30 text-emerald-300">
          <CheckCircle className="w-4 h-4 text-emerald-400" weight="fill" />
          <AlertDescription>{success}</AlertDescription>
        </Alert>
      )}

      {/* Lista de servicios */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((service) => (
          <div
            key={service.id}
            className="group flex flex-col rounded-2xl bg-zinc-900/50 border border-white/[0.06] backdrop-blur-xl overflow-hidden transition-all duration-500 hover:border-violet-500/25 hover:bg-zinc-900/70"
          >
            {service.img_url && (
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.img_url || "/placeholder.svg"}
                  alt={service.name}
                  width={400}
                  height={250}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-transparent to-transparent" />
              </div>
            )}
            <div className="p-6 flex flex-col flex-1">
              <div className="flex items-start justify-between gap-3 mb-3">
                <h3 className="text-lg font-semibold text-white tracking-tight leading-snug">
                  {service.name}
                </h3>
                <div className="flex gap-2 shrink-0">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => openEditDialog(service)}
                    className="h-8 w-8 p-0 rounded-lg border-white/10 bg-white/[0.04] text-zinc-300 hover:text-white hover:bg-white/[0.08]"
                  >
                    <PencilSimple className="w-4 h-4" />
                  </Button>
                  <ConfirmDialog
                    title="Eliminar servicio"
                    description={`¿Estás seguro de que quieres eliminar "${service.name}"? Esta acción no se puede deshacer.`}
                    onConfirm={() => handleDelete(service)}
                    trigger={
                      <Button
                        size="sm"
                        variant="destructive"
                        className="h-8 w-8 p-0 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 hover:text-red-300"
                      >
                        <Trash className="w-4 h-4" />
                      </Button>
                    }
                  />
                </div>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed line-clamp-3 flex-1 mb-4">
                {service.description}
              </p>
              <div className="pt-4 border-t border-white/[0.06]">
                <div className="text-2xl font-bold bg-gradient-to-r from-violet-400 to-violet-300 bg-clip-text text-transparent">
                  {formatPrice(
                    Number(service.price),
                    service.currency as CurrencyCode,
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {services.length === 0 && (
        <div className="text-center py-16">
          <div className="text-white text-xl mb-4 font-medium">
            No hay servicios registrados
          </div>
          <p className="text-zinc-500">Agrega el primer servicio para comenzar</p>
        </div>
      )}
    </>
  )
}
