// Slug semántico para URLs públicas de servicios y productos
// Convierte "Piercing de Nariz" -> "piercing-de-nariz"

export function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // quitar tildes
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-")
}

// El slug público incluye el id al final para garantizar unicidad y estabilidad
export function slugFor(name: string, id: number): string {
  return `${slugify(name) || "item"}-${id}`
}

// Devuelve el id numérico al final del slug, o null si no coincide el formato
export function idFromSlug(slug: string): number | null {
  const match = slug.match(/-(\d+)$/)
  if (!match) return null
  const id = Number(match[1])
  return Number.isFinite(id) ? id : null
}