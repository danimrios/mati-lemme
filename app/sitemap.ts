import { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://dmg.media.com.ar"
  const langs = ["es", "en", "pt"] as const
  return langs.map((lang) => ({
    url: `${base}/${lang}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: lang === "es" ? 1 : 0.8,
  }))
}
