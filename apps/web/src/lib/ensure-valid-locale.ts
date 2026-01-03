import { isLocale } from "@/paraglide/runtime"

export function ensureValidLocale(locale: string | undefined): Response | null {
  if (!locale || !isLocale(locale)) {
    return new Response(null, { status: 404 })
  }

  return null
}
