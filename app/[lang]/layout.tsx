import type { Metadata } from "next"
import { Playfair_Display, Bebas_Neue, DM_Sans } from "next/font/google"
import type { Lang } from "@/dictionaries"
import "../globals.css"

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["700", "900"],
  style: ["normal", "italic"],
  display: "swap",
})
const bebas = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
})
const dmSans = DM_Sans({
  variable: "--font-dm",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
})

const locales: Lang[] = ["es", "en", "pt"]

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

const metaByLang: Record<Lang, { title: string; description: string }> = {
  es: {
    title: "Matías Lemme | Media Buyer & Marketing Strategist",
    description:
      "Especialista en Performance Marketing y Psicología del Consumo. Consultor integral en adquisición de clientes. Buenos Aires, Argentina.",
  },
  en: {
    title: "Matías Lemme | Media Buyer & Marketing Strategist",
    description:
      "Specialist in Performance Marketing and Consumer Psychology. Integral consultant in customer acquisition. Buenos Aires, Argentina.",
  },
  pt: {
    title: "Matías Lemme | Media Buyer & Marketing Strategist",
    description:
      "Especialista em Performance Marketing e Psicologia do Consumidor. Consultor integral em aquisição de clientes. Buenos Aires, Argentina.",
  },
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await params
  const validLang: Lang = locales.includes(lang as Lang) ? (lang as Lang) : "es"
  const meta = metaByLang[validLang]

  return {
    metadataBase: new URL("https://dmg.media.com.ar"),
    title: meta.title,
    description: meta.description,
    keywords: ["media buyer", "performance marketing", "psicología del consumo", "neuromarketing", "publicidad digital", "Buenos Aires"],
    alternates: {
      canonical: `https://dmg.media.com.ar/${validLang}`,
      languages: {
        es: "https://dmg.media.com.ar/es",
        en: "https://dmg.media.com.ar/en",
        pt: "https://dmg.media.com.ar/pt",
      },
    },
    openGraph: {
      type: "website",
      locale: validLang === "es" ? "es_AR" : validLang === "pt" ? "pt_BR" : "en_US",
      url: `https://dmg.media.com.ar/${validLang}`,
      siteName: "Matías Lemme",
      title: meta.title,
      description: meta.description,
      images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    },
  }
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  const validLang: Lang = locales.includes(lang as Lang) ? (lang as Lang) : "es"

  return (
    <html
      lang={validLang}
      className={`${playfair.variable} ${bebas.variable} ${dmSans.variable}`}
    >
      <body className="min-h-full">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Matías Lemme",
              jobTitle: "Media Buyer & Marketing Strategist",
              url: "https://dmg.media.com.ar",
              sameAs: ["https://www.instagram.com/dmg.media"],
              worksFor: {
                "@type": "Organization",
                name: "DMG Media SA",
                url: "https://dmg.media",
              },
              address: {
                "@type": "PostalAddress",
                addressLocality: "Buenos Aires",
                addressCountry: "AR",
              },
            }),
          }}
        />
      </body>
    </html>
  )
}
