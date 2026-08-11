import Image from "next/image"
import { cn } from "@/lib/utils"

interface BrandLogoProps {
  className?: string
  alt?: string
}

export function BrandLogo({ className, alt = "Blue Moon Studio" }: BrandLogoProps) {
  return (
    <Image
      src="/logo.png"
      alt={alt}
      width={64}
      height={64}
      priority
      className={cn("object-contain", className)}
    />
  )
}
