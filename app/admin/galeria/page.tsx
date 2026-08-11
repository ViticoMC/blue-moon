"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Trash, Plus, CalendarBlank, CheckCircle } from "@phosphor-icons/react"
import { ImageModal } from "@/components/image-modal"
import { checkSession } from "@/lib/check-session"
import { ImageUpload } from "@/components/image-upload"
import { CloudinaryUploadResult, deleteFromCloudinary, publicIdFromUrl } from "@/lib/cloudinary"
import { Textarea } from "@/components/ui/textarea"
import { PageHeader } from "@/components/admin/page-header"
import { ConfirmDialog } from "@/components/admin/confirm-dialog"

interface GalleryItem {
  id: number
  img_url: string
  fecha: Date
  description: string
}

export default function GalleryPage() {
  const [gallery, setGallery] = useState<GalleryItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [editingImg, setEditingImg] = useState<GalleryItem | null>(null)
  const [success, setSuccess] = useState("")

  const router = useRouter()

  const [formData, setFormData] = useState({
    img_url: "",
    fecha: new Date().toISOString().split("T")[0],
    description: "",
  })

  useEffect(() => {
    fetchGallery()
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

  const fetchGallery = async () => {
    try {
      const response = await fetch("/api/gallery")
      if (response.ok) {
        const data = await response.json()
        setGallery(data)
      } else {
        setError("Error al cargar Galeria")
      }
    } catch (error) {
      setError("Error al cargar galería")
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError("")

    try {
      const galleryData = {
        img_url: formData.img_url,
        fecha: formData.fecha,
        description: formData.description,
      }

      const url = editingImg ? `/api/gallery/${editingImg.id}` : "/api/gallery"
      const method = editingImg ? "PUT" : "POST"

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...galleryData }),
      })
      if (response.ok) {
        fetchGallery()
        setIsDialogOpen(false)
        resetForm()
        setSuccess(editingImg ? "¡Imagen actualizada!" : "¡Imagen agregada!")
        setTimeout(() => setSuccess(""), 3000)
      } else {
        const errorData = await response.json()
        setError(errorData.error || "Error al guardar servicio")
      }
    } catch (error) {
      setError("Error al guardar imagen")
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (item: GalleryItem) => {
    try {
      if (item.img_url && item.img_url.includes("cloudinary")) {
        const publicId = publicIdFromUrl(item.img_url)
        if (publicId) {
          await deleteFromCloudinary(publicId)
        }
      }

      const response = await fetch(`/api/gallery/${item.id}`, {
        method: "DELETE",
      })

      if (response.ok) {
        fetchGallery()
        setSuccess("¡Imagen eliminada!")
        setTimeout(() => setSuccess(""), 3000)
      } else {
        setError("Error al eliminar imagen")
      }
    } catch (error) {
      setError("Error de conexión")
    }
  }

  const resetForm = () => {
    setFormData({
      img_url: "",
      fecha: new Date().toISOString().split("T")[0],
      description: "",
    })
    setEditingImg(null)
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

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="h-4 w-40 bg-zinc-800/60 rounded-full animate-pulse" />
        <div className="h-10 w-72 bg-zinc-800/60 rounded-lg animate-pulse" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="aspect-[3/4] rounded-2xl bg-zinc-900/50 border border-white/[0.06] animate-pulse" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <>
      <PageHeader
        eyebrow="Gestión"
        title="Gestión de Galería"
        description="Administra las fotos de los trabajos realizados y muestra tu portafolio profesional."
        actions={
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button
                onClick={resetForm}
                className="rounded-full bg-violet-600 hover:bg-violet-500 text-white shadow-[0_4px_20px_rgba(139,92,246,0.3)]"
              >
                <Plus className="w-4 h-4" weight="bold" />
                Nueva Imagen
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md bg-zinc-950/95 border-white/10 backdrop-blur-2xl">
              <DialogHeader>
                <DialogTitle className="text-white text-xl">
                  {editingImg ? "Editar Imagen" : "Agregar Nueva Imagen"}
                </DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <ImageUpload
                    onUploadComplete={handleImageUpload}
                    onUploadError={handleImageError}
                    currentImageUrl={formData.img_url}
                    folder="blue-moon-studio/services"
                  />
                </div>
                <div>
                  <Label htmlFor="description" className="text-zinc-300">
                    Descripción
                  </Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    rows={3}
                    className="bg-white/[0.04] border-white/10 text-white placeholder:text-zinc-600 focus-visible:ring-violet-500/50"
                  />
                </div>
                <div>
                  <Label htmlFor="date_taken" className="text-zinc-300">
                    Fecha del Trabajo
                  </Label>
                  <Input
                    id="date_taken"
                    type="date"
                    value={formData.fecha}
                    onChange={(e) =>
                      setFormData({ ...formData, fecha: e.target.value })
                    }
                    required
                    className="bg-white/[0.04] border-white/10 text-white placeholder:text-zinc-600 focus-visible:ring-violet-500/50 [color-scheme:dark]"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full rounded-full bg-violet-600 hover:bg-violet-500 text-white"
                  disabled={saving}
                >
                  {saving ? "Subiendo..." : editingImg ? "Actualizar Imagen" : "Agregar Imagen"}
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

      {/* Galería */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {gallery.map((item) => (
          <div
            key={item.id}
            className="group relative rounded-2xl bg-zinc-900/50 border border-white/[0.06] backdrop-blur-xl p-2 overflow-hidden transition-all duration-500 hover:border-amber-500/25 hover:bg-zinc-900/70"
          >
            <div className="relative overflow-hidden rounded-xl">
              <ImageModal
                src={item.img_url || "/placeholder.svg"}
                alt={`Trabajo realizado el ${item.fecha}`}
                className="w-full h-48 object-cover rounded-xl transition-transform duration-700 group-hover:scale-105"
              />

              {item.description && (
                <div className="pointer-events-none absolute inset-0 bg-zinc-950/80 backdrop-blur-sm text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 text-sm flex items-center justify-center text-center">
                  {item.description}
                </div>
              )}

              <div className="pointer-events-none absolute bottom-2 left-2 bg-zinc-950/80 border border-white/10 text-zinc-300 px-2.5 py-1 rounded-full text-xs flex items-center gap-1.5">
                <CalendarBlank className="w-3 h-3 text-amber-400" weight="fill" />
                {new Date(item.fecha).toLocaleDateString()}
              </div>

              <ConfirmDialog
                title="Eliminar imagen"
                description="¿Estás seguro de que quieres eliminar esta imagen? Esta acción no se puede deshacer."
                onConfirm={() => handleDelete(item)}
                trigger={
                  <Button
                    size="sm"
                    variant="destructive"
                    className="absolute top-2 right-2 h-8 w-8 p-0 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 hover:text-red-300 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash className="w-4 h-4" />
                  </Button>
                }
              />
            </div>
          </div>
        ))}
      </div>

      {gallery.length === 0 && (
        <div className="text-center py-16">
          <div className="text-white text-xl mb-4 font-medium">
            No hay imágenes en la galería
          </div>
          <p className="text-zinc-500">Agrega la primera imagen para comenzar</p>
        </div>
      )}
    </>
  )
}
