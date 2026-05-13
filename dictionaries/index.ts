import type { Dictionary } from "./es"

export type { Dictionary }
export type Lang = "es" | "en" | "pt"

const loaders: Record<Lang, () => Promise<Dictionary>> = {
  es: () => import("./es").then((m) => m.es),
  en: () => import("./en").then((m) => m.en),
  pt: () => import("./pt").then((m) => m.pt),
}

export async function getDictionary(lang: string): Promise<Dictionary> {
  const loader = loaders[lang as Lang] ?? loaders.es
  return loader()
}
