"use client"

import Image from "next/image"
import { DialogContent, DialogTitle } from "@/components/ui/dialog"

interface ImageModalContentProps {
  src: string
  alt: string
}

export default function ImageModalContent({ src, alt }: ImageModalContentProps) {
  return (
    <DialogContent className="max-w-[95vw] md:max-w-4xl p-0 border-none bg-transparent shadow-none flex items-center justify-center">
      <DialogTitle className="sr-only">{alt}</DialogTitle>
      <div className="relative w-full h-[85vh] flex items-center justify-center">
        <Image
          src={src || "/placeholder.svg"}
          alt={alt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 95vw, 80vw"
        />
      </div>
    </DialogContent>
  )
}