"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Upload, X } from "@phosphor-icons/react"
import Image from "next/image"
import { uploadToCloudinary, validateImageFile, type CloudinaryUploadResult } from "@/lib/cloudinary"

interface ImageUploadProps {
  onUploadComplete: (result: CloudinaryUploadResult) => void
  onUploadError: (error: string) => void
  currentImageUrl?: string
  folder?: string
  className?: string
}

export function ImageUpload({
  onUploadComplete,
  onUploadError,
  currentImageUrl,
  folder = "blue-moon-studio",
  className = "",
}: ImageUploadProps) {
  const [uploading, setUploading] = useState(false)
  const [dragActive, setDragActive] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string | null>(currentImageUrl || null)
  const [uploadProgress, setUploadProgress] = useState(0)

  const handleFileSelect = async (file: File) => {
    // Validar archivo
    const validation = validateImageFile(file)
    if (!validation.isValid) {
      onUploadError(validation.error!)
      return
    }

    // Crear preview
    const reader = new FileReader()
    reader.onload = (e) => {
      setPreviewUrl(e.target?.result as string)
    }
    reader.readAsDataURL(file)

    // Subir archivo
    setUploading(true)
    setUploadProgress(0)

    try {
      // Simular progreso
      const progressInterval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval)
            return 90
          }
          return prev + 10
        })
      }, 200)

      const result = await uploadToCloudinary(file, folder)

      clearInterval(progressInterval)
      setUploadProgress(100)

      setTimeout(() => {
        onUploadComplete(result)
        setUploading(false)
        setUploadProgress(0)
      }, 500)
    } catch (error) {
      console.error("Error uploading:", error)
      onUploadError(error instanceof Error ? error.message : "Error subiendo imagen")
      setUploading(false)
      setUploadProgress(0)
      setPreviewUrl(currentImageUrl || null)
    }
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0])
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0])
    }
  }

  const clearPreview = () => {
    setPreviewUrl(null)
  }

  return (
    <div className={`space-y-4 ${className}`}>
      <Label className="text-zinc-300">Imagen</Label>

      {/* Área de subida */}
      <div
        className={`
          relative border-2 border-dashed rounded-xl p-6 text-center transition-all duration-300
          ${
            dragActive
              ? "border-violet-500/60 bg-violet-500/[0.06]"
              : "border-white/[0.12] hover:border-white/[0.2]"
          }
          ${uploading ? "pointer-events-none opacity-60" : ""}
        `}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        {previewUrl ? (
          <div className="relative">
            <Image
              src={previewUrl || "/placeholder.svg"}
              alt="Preview"
              width={200}
              height={200}
              className="mx-auto rounded-xl object-cover max-h-48"
            />
            {!uploading && (
              <Button
                type="button"
                variant="destructive"
                size="sm"
                className="absolute top-2 right-2 h-8 w-8 p-0 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20"
                onClick={clearPreview}
              >
                <X className="w-4 h-4" />
              </Button>
            )}
          </div>
        ) : (
          <div className="space-y-4 py-2">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
              <Upload className="w-6 h-6 text-violet-400" />
            </div>
            <div>
              <p className="text-white font-medium">Arrastra una imagen aquí</p>
              <p className="text-sm text-zinc-500 mt-1">o haz clic para seleccionar</p>
            </div>
          </div>
        )}

        {/* Barra de progreso */}
        {uploading && (
          <div className="absolute bottom-4 left-4 right-4">
            <div className="bg-white/10 rounded-full h-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-violet-500 to-violet-400 h-2 rounded-full transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
            <p className="text-sm text-zinc-400 mt-2">
              {uploadProgress < 100 ? `Subiendo... ${uploadProgress}%` : "¡Completado!"}
            </p>
          </div>
        )}

        {/* Input oculto */}
        <Input
          type="file"
          accept="image/*"
          onChange={handleInputChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          disabled={uploading}
        />
      </div>

      {/* Información */}
      <div className="text-sm text-zinc-500 space-y-1">
        <p>• Formatos permitidos: JPG, PNG, WEBP</p>
        <p>• Tamaño máximo: 10MB</p>
      </div>
    </div>
  )
}
