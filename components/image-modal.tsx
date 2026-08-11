"use client"

import Image from "next/image"
import { lazy, Suspense } from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"

const ImageModalContent = lazy(() => import("@/components/image-modal-content"))

interface ImageModalProps {
  src: string
  alt: string
  className?: string
}

export function ImageModal({ src, alt, className = "" }: ImageModalProps) {
  return (
    <DialogPrimitive.Root>
      <DialogPrimitive.Trigger asChild>
        <Image
          src={src || "/placeholder.svg"}
          alt={alt}
          width={400}
          height={400}
          className={`cursor-pointer hover:opacity-90 transition-all duration-300 rounded-lg hover:scale-[1.02] ${className}`}
        />
      </DialogPrimitive.Trigger>
      <Suspense fallback={null}>
        <ImageModalContent src={src} alt={alt} />
      </Suspense>
    </DialogPrimitive.Root>
  )
}