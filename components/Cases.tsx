import type { Dictionary } from "@/dictionaries"
import RevealOnScroll from "./RevealOnScroll"

interface CasesProps {
  dict: Dictionary
}

export default function Cases({ dict }: CasesProps) {
  const c = dict.cases
  return (
    <section
      id="casos"
      style={{ backgroundColor: "var(--cream)" }}
      className="py-24 px-6"
    >
      <div className="max-w-[1100px] mx-auto">
        {/* Header */}
        <RevealOnScroll>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14">
            <div>
              <div className="flex items-center gap-4 mb-5">
                <div style={{ backgroundColor: "var(--gold)" }} className="h-px w-10" />
                <span
                  style={{ fontFamily: "var(--font-dm)", color: "var(--warm-gray)" }}
                  className="text-xs uppercase tracking-[0.2em] font-medium"
                >
                  {c.label}
                </span>
              </div>
              <h2
                style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)" }}
                className="leading-tight"
              >
                <span
                  style={{ fontFamily: "var(--font-playfair)", color: "var(--ink)" }}
                  className="font-black"
                >
                  {c.title}{" "}
                </span>
                <span
                  style={{ fontFamily: "var(--font-playfair)", color: "var(--rust)" }}
                  className="font-black italic"
                >
                  {c.titleItalic}
                </span>
                <span
                  style={{ fontFamily: "var(--font-playfair)", color: "var(--ink)" }}
                  className="font-black"
                >
                  {c.titleEnd}
                </span>
              </h2>
            </div>
            <a
              href="#contacto"
              style={{
                border: "1.5px solid var(--ink)",
                color: "var(--ink)",
                fontFamily: "var(--font-dm)",
              }}
              className="self-start sm:self-auto px-6 py-3 text-sm font-medium uppercase tracking-wider transition-colors duration-200 hover:bg-[--ink] hover:text-[--cream] whitespace-nowrap"
            >
              {c.cta}
            </a>
          </div>
        </RevealOnScroll>

        {/* Cards */}
        <RevealOnScroll delay={0.1}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {c.items.map(({ industry, name, metric, metricLabel, desc }) => (
              <div
                key={name}
                style={{
                  backgroundColor: "var(--off-white)",
                  border: "1px solid rgba(26,24,20,0.07)",
                }}
                className="overflow-hidden"
              >
                {/* Top dark */}
                <div
                  style={{
                    backgroundColor: "var(--ink)",
                    borderLeft: "3px solid var(--gold)",
                  }}
                  className="p-6"
                >
                  <p
                    style={{ fontFamily: "var(--font-dm)", color: "var(--warm-gray)" }}
                    className="text-xs uppercase tracking-widest mb-2"
                  >
                    {industry}
                  </p>
                  <p
                    style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
                    className="font-bold text-base leading-snug"
                  >
                    {name}
                  </p>
                </div>
                {/* Bottom */}
                <div className="p-6">
                  <p
                    style={{
                      fontFamily: "var(--font-playfair)",
                      color: "var(--ink)",
                      fontSize: "clamp(1.4rem, 3.5vw, 2rem)",
                    }}
                    className="font-black leading-tight mb-1"
                  >
                    {metric}
                  </p>
                  <p
                    style={{ fontFamily: "var(--font-dm)", color: "var(--warm-gray)" }}
                    className="text-xs uppercase tracking-widest mb-3"
                  >
                    {metricLabel}
                  </p>
                  <p
                    style={{ fontFamily: "var(--font-dm)", color: "var(--ink)" }}
                    className="text-sm leading-relaxed opacity-60"
                  >
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  )
}
