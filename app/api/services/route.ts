import { type NextRequest, NextResponse } from "next/server"
import { revalidatePath } from "next/cache"
import { database } from "@/lib/db-vercel"
import { requireAuth } from "@/lib/auth"
import {
  DEFAULT_STORED_CURRENCY,
  isCurrency,
  normalizeCurrency,
} from "@/lib/currency"
import { withPriceInBaseCurrency } from "@/lib/exchange-rate"

export async function GET() {
  try {
    const services = await database.getServices()
    const enriched = await withPriceInBaseCurrency(
      services.map((service) => ({
        ...service,
        currency: normalizeCurrency(service.currency, DEFAULT_STORED_CURRENCY),
      })),
    )
    return NextResponse.json(enriched)
  } catch (error) {
    console.error("Error in GET /api/services:", error)
    return NextResponse.json({ error: "Error al obtener servicios" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    // Verificar autenticación
    await requireAuth()

    const serviceData = await request.json()
    

    // Validar datos requeridos
    if (!serviceData.name || !serviceData.price) {
      return NextResponse.json({ error: "Nombre y precio son requeridos" }, { status: 400 })
    }

    if (serviceData.currency !== undefined && !isCurrency(serviceData.currency)) {
      return NextResponse.json({ error: "Moneda inválida" }, { status: 400 })
    }

    const service = await database.createService({
      ...serviceData,
      currency: normalizeCurrency(
        serviceData.currency,
        DEFAULT_STORED_CURRENCY,
      ),
    })
    revalidatePath("/servicios/[slug]", "page")
    return NextResponse.json(service)
  } catch (error) {
    console.error("Error in POST /api/services:", error)

    if (error instanceof Error && error.message === "No autorizado") {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 })
    }

    return NextResponse.json({ error: "Error al crear servicio" }, { status: 500 })
  }
}
export async function PUT(request: NextRequest) {
  try {
    // Verificar autenticación
    await requireAuth()

    // Obtener datos del body
    const body = await request.json()
    const { id, ...updates } = body

    if (!id) {
      return NextResponse.json({ error: "ID del servicio requerido" }, { status: 400 })
    }

    if (updates.currency !== undefined && !isCurrency(updates.currency)) {
      return NextResponse.json({ error: "Moneda inválida" }, { status: 400 })
    }

    const updatedService = await database.updateService(
      Number(id),
      updates.currency !== undefined
        ? { ...updates, currency: normalizeCurrency(updates.currency) }
        : updates,
    )

    revalidatePath("/servicios/[slug]", "page")
    return NextResponse.json(updatedService)
  } catch (error) {
    console.error("Error in PUT /api/services:", error)

    if (error instanceof Error && error.message === "Servicio no encontrado") {
      return NextResponse.json({ error: "Servicio no encontrado" }, { status: 404 })
    }

    if (error instanceof Error && error.message === "No autorizado") {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 })
    }

    return NextResponse.json({ error: "Error al actualizar servicio" }, { status: 500 })
  }
}

