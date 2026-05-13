import type { Dictionary } from "@/dictionaries"
import RevealOnScroll from "./RevealOnScroll"

interface ServicesProps {
  dict: Dictionary
}

export default function Services({ dict }: ServicesProps) {
  const s = dict.services
  return (
    <section
      id="servicios"
      style={{ backgroundColor: "var(--ink)" }}
      className="py-24 px-6"
    >
      <div className="max-w-[1100px] mx-auto">
        <RevealOnScroll>
          <div className="mb-14">
            <div className="flex items-center gap-4 mb-5">
              <div style={{ backgroundColor: "var(--gold)" }} className="h-px w-10" />
              <span
                style={{ fontFamily: "var(--font-dm)", color: "var(--warm-gray)" }}
                className="text-xs uppercase tracking-[0.2em] font-medium"
              >
                {s.label}
              </span>
            </div>
            <h2
              style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)" }}
              className="leading-tight"
            >
              <span
                style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
                className="font-black"
              >
                {s.title}{" "}
              </span>
              <span
                style={{ fontFamily: "var(--font-playfair)", color: "var(--gold)" }}
                className="font-black italic"
              >
                {s.titleItalic}
              </span>
              <span
                style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
                className="font-black"
              >
                {s.titleEnd}
              </span>
            </h2>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {s.items.map(({ num, title, desc, tag }) => (
              <div
                key={num}
                style={{ borderColor: "rgba(255,255,255,0.08)" }}
                className="relative border p-8 transition-colors duration-200 hover:bg-[rgba(201,168,76,0.06)] group"
              >
                <p
                  style={{
                    fontFamily: "var(--font-bebas)",
                    color: "var(--gold)",
                    opacity: 0.15,
                    fontSize: "5rem",
                    lineHeight: 1,
                  }}
                  className="absolute top-4 right-6 select-none pointer-events-none"
                  aria-hidden
                >
                  {num}
                </p>
                <p
                  style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)", fontSize: "1.1rem" }}
                  className="font-bold mb-3 leading-snug pr-12"
                >
                  {title}
                </p>
                <p
                  style={{ fontFamily: "var(--font-dm)", color: "var(--cream)" }}
                  className="text-sm leading-relaxed opacity-50 mb-6"
                >
                  {desc}
                </p>
                <span
                  style={{
                    fontFamily: "var(--font-dm)",
                    color: "var(--gold)",
                    border: "1px solid rgba(201,168,76,0.3)",
                  }}
                  className="text-xs uppercase tracking-widest px-3 py-1 font-medium"
                >
                  {tag}
                </span>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  )
}
