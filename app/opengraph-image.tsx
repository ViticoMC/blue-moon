import { renderOGImage } from "@/lib/og-image"

export const runtime = "nodejs"

export const alt = "Blue Moon Studio - Perforaciones Corporales Profesionales"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OGImage() {
  return renderOGImage({ title: "Piercing y Perforaciones Corporales en La Habana" })
}