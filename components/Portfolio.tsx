import type { Dictionary } from "@/dictionaries"
import RevealOnScroll from "./RevealOnScroll"

interface PortfolioProps {
  dict: Dictionary
}

function PortfolioCard({ item }: { item: Dictionary["portfolio"]["items"][number] }) {
  return (
    <div className="group overflow-hidden">
      {/* Image area */}
      <div
        className="relative flex items-center justify-center overflow-hidden"
        style={{ height: "220px", backgroundColor: "rgba(122,114,104,0.2)" }}
      >
        {/* TODO: reemplazar con <Image> de Next.js */}
        <span
          style={{
            fontFamily: "var(--font-dm)",
            color: "rgba(245,240,232,0.3)",
            fontSize: "0.8rem",
          }}
        >
          [ Imagen del proyecto ]
        </span>

        {/* Hover overlay */}
        <div
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ backgroundColor: "rgba(26,24,20,0.6)" }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#C9A84C"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
        </div>
      </div>

      {/* Content area */}
      <div style={{ backgroundColor: "#242018", padding: "1.5rem" }}>
        <span
          style={{
            fontFamily: "var(--font-dm)",
            color: "var(--gold)",
            fontSize: "0.68rem",
            textTransform: "uppercase",
            letterSpacing: "0.16em",
          }}
        >
          {item.category}
        </span>

        <h3
          style={{
            fontFamily: "var(--font-playfair)",
            color: "var(--cream)",
            fontSize: "1.2rem",
            fontWeight: 700,
            marginTop: "0.5rem",
            lineHeight: 1.3,
          }}
        >
          {item.title}
        </h3>

        <p
          style={{
            fontFamily: "var(--font-dm)",
            color: "rgba(245,240,232,0.5)",
            fontSize: "0.85rem",
            lineHeight: 1.65,
            marginTop: "0.5rem",
          }}
        >
          {item.desc}
        </p>

        {item.metrics.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginTop: "1rem" }}>
            {item.metrics.map((m) => (
              <span
                key={m}
                style={{
                  backgroundColor: "rgba(201,168,76,0.1)",
                  border: "1px solid rgba(201,168,76,0.2)",
                  color: "var(--gold)",
                  fontSize: "0.7rem",
                  padding: "0.2rem 0.6rem",
                  fontFamily: "var(--font-dm)",
                }}
              >
                {m}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default function Portfolio({ dict }: PortfolioProps) {
  const p = dict.portfolio
  const waHref = `https://wa.me/XXXXXXXXXX?text=${encodeURIComponent(dict.whatsapp.message)}`

  return (
    <section
      id="portfolio"
      style={{ backgroundColor: "var(--ink)" }}
      className="py-28 px-6"
    >
      <div className="max-w-[1100px] mx-auto">
        {/* Header */}
        <RevealOnScroll className="text-center mb-16">
          <p
            style={{
              fontFamily: "var(--font-dm)",
              color: "var(--gold)",
              fontSize: "0.75rem",
              textTransform: "uppercase",
              letterSpacing: "0.22em",
            }}
            className="mb-4"
          >
            {p.label}
          </p>
          <h2
            style={{ fontSize: "clamp(1.8rem, 5vw, 3.4rem)" }}
            className="leading-tight mb-5"
          >
            <span
              style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
              className="font-black"
            >
              {p.title}{" "}
            </span>
            <span
              style={{ fontFamily: "var(--font-playfair)", color: "var(--gold)" }}
              className="font-black italic"
            >
              {p.titleItalic}
            </span>
            <span
              style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
              className="font-black"
            >
              {p.titleEnd}
            </span>
          </h2>
          <p
            style={{ fontFamily: "var(--font-dm)", color: "var(--cream)" }}
            className="text-base leading-relaxed opacity-50 max-w-lg mx-auto"
          >
            {p.subtitle}
          </p>
        </RevealOnScroll>

        {/* Grid */}
        <RevealOnScroll delay={0.2}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {p.items.map((item) => (
              <PortfolioCard key={item.title} item={item} />
            ))}
          </div>
        </RevealOnScroll>

        {/* Footer CTA — split on "? " so the question stays gray and the link turns gold */}
        <RevealOnScroll delay={0.3} className="text-center mt-14">
          <p
            style={{ fontFamily: "var(--font-dm)", color: "var(--cream)" }}
            className="text-sm opacity-50"
          >
            {(() => {
              const idx = p.moreCta.indexOf("? ")
              if (idx === -1) return (
                <a href={waHref} target="_blank" rel="noopener noreferrer"
                  style={{ color: "var(--gold)", opacity: 1, textDecoration: "underline", textUnderlineOffset: "3px" }}
                  className="hover:opacity-80 transition-opacity">
                  {p.moreCta}
                </a>
              )
              return (
                <>
                  {p.moreCta.slice(0, idx + 2)}
                  <a href={waHref} target="_blank" rel="noopener noreferrer"
                    style={{ color: "var(--gold)", opacity: 1, textDecoration: "underline", textUnderlineOffset: "3px" }}
                    className="hover:opacity-80 transition-opacity">
                    {p.moreCta.slice(idx + 2)}
                  </a>
                </>
              )
            })()}
          </p>
        </RevealOnScroll>
      </div>
    </section>
  )
}
