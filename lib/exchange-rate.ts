import {
  BASE_CURRENCY,
  DEFAULT_STORED_CURRENCY,
  normalizeCurrency,
  roundMoney,
  type CurrencyCode,
} from "@/lib/currency"

export interface ExchangeRateProvider {
  name: string
  getRate(from: CurrencyCode, to: CurrencyCode): Promise<number | null>
}

const DEFAULT_USD_TO_CUP_FALLBACK = 400
const RATE_CACHE_SECONDS = 3600

function getFallbackUsdToCupRate(): number {
  const configured = Number(process.env.USD_CUP_FALLBACK_RATE)
  return Number.isFinite(configured) && configured > 0
    ? configured
    : DEFAULT_USD_TO_CUP_FALLBACK
}

function extractRate(payload: unknown, to: CurrencyCode): number | null {
  if (typeof payload === "number") {
    return payload > 0 ? payload : null
  }

  if (!payload || typeof payload !== "object") return null

  const data = payload as Record<string, unknown>
  const rates = data.rates

  if (rates && typeof rates === "object") {
    const value = (rates as Record<string, unknown>)[to]
    if (typeof value === "number" && value > 0) return value
  }

  const nestedData = data.data
  if (nestedData && typeof nestedData === "object") {
    const value = (nestedData as Record<string, unknown>)[to]
    if (typeof value === "number" && value > 0) return value
  }

  for (const key of ["rate", "conversion_rate", "value"]) {
    const value = data[key]
    if (typeof value === "number" && value > 0) return value
  }

  return null
}

export const httpExchangeRateProvider: ExchangeRateProvider = {
  name: "http",
  async getRate(from, to) {
    const urlTemplate = process.env.EXCHANGE_RATE_API_URL
    if (!urlTemplate) return null

    const apiKey = process.env.EXCHANGE_RATE_API_KEY ?? ""
    const url = urlTemplate
      .replaceAll("{from}", from)
      .replaceAll("{to}", to)
      .replaceAll("{apiKey}", apiKey)

    try {
      const response = await fetch(url, {
        next: { revalidate: RATE_CACHE_SECONDS },
      })
      if (!response.ok) return null
      const payload: unknown = await response.json()
      return extractRate(payload, to)
    } catch {
      return null
    }
  },
}

export const fallbackExchangeRateProvider: ExchangeRateProvider = {
  name: "fallback",
  async getRate(from, to) {
    if (from === to) return 1

    const usdToCup = getFallbackUsdToCupRate()
    if (from === "USD" && to === "CUP") return usdToCup
    if (from === "CUP" && to === "USD") return 1 / usdToCup

    return null
  },
}

const providers: ExchangeRateProvider[] = [
  httpExchangeRateProvider,
  fallbackExchangeRateProvider,
]

export function registerExchangeRateProvider(
  provider: ExchangeRateProvider,
  options?: { replace?: boolean },
): void {
  if (options?.replace) {
    providers.splice(0, providers.length, provider)
    return
  }
  providers.unshift(provider)
}

export async function getExchangeRate(
  from: CurrencyCode,
  to: CurrencyCode,
): Promise<number | null> {
  if (from === to) return 1

  for (const provider of providers) {
    try {
      const rate = await provider.getRate(from, to)
      if (rate && Number.isFinite(rate) && rate > 0) return rate
    } catch {
      continue
    }
  }

  return null
}

export async function convertAmount(
  amount: number,
  from: CurrencyCode,
  to: CurrencyCode,
): Promise<number | null> {
  const numericAmount = Number(amount)
  if (!Number.isFinite(numericAmount)) return null
  if (from === to) return roundMoney(numericAmount)

  const rate = await getExchangeRate(from, to)
  if (!rate) return null
  return roundMoney(numericAmount * rate)
}

export async function toBaseCurrency(
  amount: number,
  currency: unknown,
  target: CurrencyCode = BASE_CURRENCY,
): Promise<number> {
  const source = normalizeCurrency(currency, DEFAULT_STORED_CURRENCY)
  const numericAmount = Number(amount)
  const safeAmount = Number.isFinite(numericAmount) ? numericAmount : 0
  if (source === target) return roundMoney(safeAmount)

  const converted = await convertAmount(safeAmount, source, target)
  return converted ?? roundMoney(safeAmount)
}

export async function withPriceInBaseCurrency<
  T extends { price: number; currency?: string | null },
>(items: T[]): Promise<Array<T & { priceUsd: number }>> {
  return Promise.all(
    items.map(async (item) => ({
      ...item,
      priceUsd: await toBaseCurrency(item.price, item.currency),
    })),
  )
}
