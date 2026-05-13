import type { Dictionary } from "@/dictionaries"
import RevealOnScroll from "./RevealOnScroll"

interface PhilosophyProps {
  dict: Dictionary
}

export default function Philosophy({ dict }: PhilosophyProps) {
  const ph = dict.philosophy
  return (
    <section
      id="filosofia"
      style={{ backgroundColor: "var(--bone)" }}
      className="py-24 px-6"
    >
      <div className="max-w-[1100px] mx-auto">
        {/* Header */}
        <RevealOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-14">
            <div>
              <div className="flex items-center gap-4 mb-5">
                <div style={{ backgroundColor: "var(--gold)" }} className="h-px w-10" />
                <span
                  style={{ fontFamily: "var(--font-dm)", color: "var(--warm-gray)" }}
                  className="text-xs uppercase tracking-[0.2em] font-medium"
                >
                  {ph.label}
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
                  {ph.title}{" "}
                </span>
                <span
                  style={{ fontFamily: "var(--font-playfair)", color: "var(--rust)" }}
                  className="font-black italic"
                >
                  {ph.titleItalic}
                </span>
                <span
                  style={{ fontFamily: "var(--font-playfair)", color: "var(--ink)" }}
                  className="font-black"
                >
                  {ph.titleEnd}
                </span>
              </h2>
            </div>
            <div className="flex items-center">
              <p
                style={{ fontFamily: "var(--font-dm)", color: "var(--ink)" }}
                className="text-base leading-relaxed opacity-70"
              >
                {ph.intro}
              </p>
            </div>
          </div>
        </RevealOnScroll>

        {/* Pillars grid */}
        <RevealOnScroll delay={0.1}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-0.5 bg-[--ink]/10">
            {ph.pillars.map(({ num, title, text }) => (
              <div
                key={num}
                style={{ backgroundColor: "var(--off-white)" }}
                className="p-10"
              >
                <p
                  style={{
                    fontFamily: "var(--font-bebas)",
                    color: "var(--gold)",
                    fontSize: "3rem",
                    lineHeight: 1,
                  }}
                  className="mb-4"
                >
                  {num}
                </p>
                <p
                  style={{ fontFamily: "var(--font-playfair)", color: "var(--ink)", fontSize: "1.15rem" }}
                  className="font-bold mb-3 leading-snug"
                >
                  {title}
                </p>
                <p
                  style={{ fontFamily: "var(--font-dm)", color: "var(--ink)" }}
                  className="text-sm leading-relaxed opacity-65"
                >
                  {text}
                </p>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  )
}
