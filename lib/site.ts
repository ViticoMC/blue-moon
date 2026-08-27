export const SITE_URL = "https://blue-moon-snowy.vercel.app"
export const SITE_NAME = "Blue Moon Studio"
export const SITE_TAGLINE = "Perforaciones Corporales Profesionales"
export const SITE_DESCRIPTION =
  "Estudio profesional de perforaciones corporales en La Habana con más de 10 años de experiencia. Máximos estándares de higiene y seguridad. +500 clientes satisfechos."

export const PHONE_DISPLAY = "+53 58951203"
export const PHONE_INTL = "5358951203"
export const WHATSAPP_URL = `https://wa.me/${PHONE_INTL}`

export const ADDRESS = "Calzada del cerro / monasterio y Churruca, #2061, Cerro, La Habana, Cuba"
export const ADDRESS_LOCALITY = "Ciudad Habana"
export const ADDRESS_COUNTRY = "CU"

export const HOURS = {
  opens: "10:00",
  closes: "17:00",
}

export const SOCIAL = {
  facebook: "https://www.facebook.com/piercing.lisandro",
  instagram: "https://www.instagram.com/piercing_lisandro/",
  whatsapp: WHATSAPP_URL,
}

export function waLink(message?: string): string {
  return message
    ? `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`
    : WHATSAPP_URL
}

export function waMessageForService(name: string): string {
  return `Hola Blue Moon Studio 👋, me interesa el servicio de ${name}. ¿Podemos coordinar una cita?`
}

export function waMessageForProduct(name: string): string {
  return `Hola Blue Moon Studio 👋, me interesa el producto ${name}. ¿Está disponible?`
}