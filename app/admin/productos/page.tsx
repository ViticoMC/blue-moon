"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { PencilSimple, Trash, Plus, CheckCircle } from "@phosphor-icons/react"
import Image from "next/image"
import { checkSession } from "@/lib/check-session"
import { ImageUpload } from "@/components/image-upload"
import { CloudinaryUploadResult, deleteFromCloudinary, publicIdFromUrl } from "@/lib/cloudinary"
import { PageHeader } from "@/components/admin/page-header"
import { ConfirmDialog } from "@/components/admin/confirm-dialog"
import {
  formatPrice,
  normalizeCurrency,
  type CurrencyCode,
} from "@/lib/currency"

interface Product {
  id: number
  nombre: string
  description: string
  price: number
  currency: string
  img_url?: string
  material: string
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [success, setSuccess] = useState("")

  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [saving, setSaving] = useState(false)

  const router = useRouter()

  const [formData, setFormData] = useState({
    nombre: "",
    material: "",
    description: "",
    price: "",
    currency: "USD" as CurrencyCode,
    img_url: "",
  })

  useEffect(() => {
    fetchProducts()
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

  const fetchProducts = async () => {
    try {
      const response = await fetch("/api/products")
      if (response.ok) {
        const data = await response.json()
        setProducts(data)
      } else {
        setError("Error al cargar productos")
      }
    } catch (error) {
      setError("Error de conexión")
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError("")

    try {
      const productData = {
        nombre: formData.nombre,
        material: formData.material,
        description: formData.description,
        price: Number.parseFloat(formData.price),
        currency: formData.currency,
        img_url: formData.img_url || editingProduct?.img_url || "",
      }

      const url = editingProduct
        ? `/api/products/${editingProduct.id}`
        : "/api/products"
      const method = editingProduct ? "PUT" : "POST"

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...productData }),
      })
      if (response.ok) {
        fetchProducts()
        setIsDialogOpen(false)
        resetForm()
        setSuccess(
          editingProduct ? "¡Producto actualizado!" : "¡Producto creado!"
        )
        setTimeout(() => setSuccess(""), 3000)
      } else {
        const errorData = await response.json()
        setError(errorData.error || "Error al guardar servicio")
      }
    } catch (error) {
      setError("Error al guardar producto")
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (product: Product) => {
    try {
      if (product.img_url && product.img_url.includes("cloudinary")) {
        const publicId = publicIdFromUrl(product.img_url)
        if (publicId) {
          await deleteFromCloudinary(publicId)
        }
      }

      const response = await fetch(`/api/products/${product.id}`, {
        method: "DELETE",
      })

      if (response.ok) {
        fetchProducts()
        setSuccess("¡Producto eliminado!")
        setTimeout(() => setSuccess(""), 3000)
      } else {
        setError("Error al eliminar producto")
      }
    } catch (error) {
      setError("Error de conexión")
    }
  }

  const resetForm = () => {
    setFormData({
      nombre: "",
      material: "",
      description: "",
      price: "",
      currency: "USD",
      img_url: "",
    })
    setEditingProduct(null)
  }

  const openEditDialog = (product: Product) => {
    setEditingProduct(product)
    setFormData({
      nombre: product.nombre,
      material: product.material,
      description: product.description,
      price: product.price.toString(),
      currency: normalizeCurrency(product.currency, "CUP"),
      img_url: product.img_url || "",
    })
    setIsDialogOpen(true)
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
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[1, 2, 3, 4].map((i) => (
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
        title="Gestión de Productos"
        description="Administra los piercings y productos a la venta, con control de inventario y precios."
        actions={
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button
                onClick={resetForm}
                className="rounded-full bg-violet-600 hover:bg-violet-500 text-white shadow-[0_4px_20px_rgba(139,92,246,0.3)]"
              >
                <Plus className="w-4 h-4" weight="bold" />
                Nuevo Producto
              </Button>
            </DialogTrigger>
            <DialogContent className="max-h-[90vh] overflow-y-auto max-w-md bg-zinc-950/95 border-white/10 backdrop-blur-2xl">
              <DialogHeader>
                <DialogTitle className="text-white text-xl">
                  {editingProduct ? "Editar Producto" : "Nuevo Producto"}
                </DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="nombre" className="text-zinc-300">
                    Nombre
                  </Label>
                  <Input
                    id="nombre"
                    value={formData.nombre}
                    onChange={(e) =>
                      setFormData({ ...formData, nombre: e.target.value })
                    }
                    required
                    className="bg-white/[0.04] border-white/10 text-white placeholder:text-zinc-600 focus-visible:ring-violet-500/50"
                  />
                </div>
                <div>
                  <Label htmlFor="material" className="text-zinc-300">
                    Material
                  </Label>
                  <Select
                    value={formData.material}
                    onValueChange={(value) =>
                      setFormData({ ...formData, material: value })
                    }
                  >
                    <SelectTrigger className="bg-white/[0.04] border-white/10 text-white focus-visible:ring-violet-500/50">
                      <SelectValue placeholder="Selecciona un material" />
                    </SelectTrigger>
                    <SelectContent className="bg-zinc-950/95 border-white/10 text-white">
                      <SelectItem value="Titanio">Titanio</SelectItem>
                      <SelectItem value="Acero Quirúrgico">
                        Acero Quirúrgico
                      </SelectItem>
                      <SelectItem value="Oro 14k">Oro 14k</SelectItem>
                      <SelectItem value="Oro 18k">Oro 18k</SelectItem>
                      <SelectItem value="Oro Rosa 14k">Oro Rosa 14k</SelectItem>
                      <SelectItem value="Plata 925">Plata 925</SelectItem>
                      <SelectItem value="Niobio">Niobio</SelectItem>
                      <SelectItem value="Titanio con Cristal">
                        Titanio con Cristal
                      </SelectItem>
                      <SelectItem value="Otros">Otros</SelectItem>
                    </SelectContent>
                  </Select>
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
                  <Label htmlFor="price" className="text-zinc-300">
                    Precio ({formData.currency})
                  </Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) =>
                      setFormData({ ...formData, price: e.target.value })
                    }
                    required
                    className="bg-white/[0.04] border-white/10 text-white placeholder:text-zinc-600 focus-visible:ring-violet-500/50"
                  />
                </div>
                <div>
                  <Label htmlFor="currency" className="text-zinc-300">
                    Moneda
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
                  {saving
                    ? "Guardando..."
                    : editingProduct
                    ? "Actualizar"
                    : "Crear"}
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

      {/* Lista de productos */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {products.map((product) => (
          <div
            key={product.id}
            className="group flex flex-col rounded-2xl bg-zinc-900/50 border border-white/[0.06] backdrop-blur-xl overflow-hidden transition-all duration-500 hover:border-sky-500/25 hover:bg-zinc-900/70"
          >
            {product.img_url && (
              <div className="relative h-40 overflow-hidden">
                <Image
                  src={product.img_url || "/placeholder.svg"}
                  alt={product.nombre}
                  width={200}
                  height={200}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-transparent to-transparent" />
              </div>
            )}
            <div className="p-5 flex flex-col flex-1">
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="text-sm font-semibold text-white tracking-tight leading-snug">
                  {product.nombre}
                </h3>
                <div className="flex gap-1.5 shrink-0">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => openEditDialog(product)}
                    className="h-8 w-8 p-0 rounded-lg border-white/10 bg-white/[0.04] text-zinc-300 hover:text-white hover:bg-white/[0.08]"
                  >
                    <PencilSimple className="w-4 h-4" />
                  </Button>
                  <ConfirmDialog
                    title="Eliminar producto"
                    description={`¿Estás seguro de que quieres eliminar "${product.nombre}"? Esta acción no se puede deshacer.`}
                    onConfirm={() => handleDelete(product)}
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
              <p className="text-xs text-zinc-500 mb-1.5">
                Material: {product.material}
              </p>
              <p className="text-sm text-zinc-400 leading-relaxed mb-3 flex-1 line-clamp-2">
                {product.description}
              </p>
              <div className="pt-3 border-t border-white/[0.06] text-lg font-bold bg-gradient-to-r from-sky-400 to-sky-300 bg-clip-text text-transparent">
                {formatPrice(
                  Number(product.price),
                  normalizeCurrency(product.currency, "CUP"),
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {products.length === 0 && (
        <div className="text-center py-16">
          <div className="text-white text-xl mb-4 font-medium">
            No hay productos registrados
          </div>
          <p className="text-zinc-500">Agrega el primer producto para comenzar</p>
        </div>
      )}
    </>
  )
}
