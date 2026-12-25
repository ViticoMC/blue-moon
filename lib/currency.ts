export const SUPPORTED_CURRENCIES = ["USD", "CUP"] as const

export type CurrencyCode = (typeof SUPPORTED_CURRENCIES)[number]

export const BASE_CURRENCY: CurrencyCode = "USD"
export const DEFAULT_STORED_CURRENCY: CurrencyCode = "CUP"

export function isCurrency(value: unknown): value is CurrencyCode {
  return (
    typeof value === "string" &&
    (SUPPORTED_CURRENCIES as readonly string[]).includes(value)
  )
}

export function normalizeCurrency(
  value: unknown,
  fallback: CurrencyCode = DEFAULT_STORED_CURRENCY,
): CurrencyCode {
  return isCurrency(value) ? value : fallback
}

export function roundMoney(amount: number): number {
  return Math.round((amount + Number.EPSILON) * 100) / 100
}

export function formatPrice(
  amount: number,
  currency: CurrencyCode = BASE_CURRENCY,
): string {
  const safeAmount = Number.isFinite(Number(amount)) ? Number(amount) : 0
  const formatted = new Intl.NumberFormat(
    currency === "USD" ? "en-US" : "es-CU",
    {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    },
  ).format(safeAmount)

  return currency === "USD" ? `USD$ ${formatted}` : `${formatted} CUP`
}
