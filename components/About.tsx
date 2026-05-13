import type { Dictionary } from "@/dictionaries"
import RevealOnScroll from "./RevealOnScroll"

interface AboutProps {
  dict: Dictionary
}

export default function About({ dict }: AboutProps) {
  const a = dict.about
  return (
    <section
      id="sobre"
      style={{ backgroundColor: "var(--cream)" }}
      className="py-24 px-6"
    >
      <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
        {/* Left */}
        <RevealOnScroll delay={0}>
          <div className="flex items-center gap-4 mb-6">
            <div style={{ backgroundColor: "var(--gold)" }} className="h-px w-10" />
            <span
              style={{ fontFamily: "var(--font-dm)", color: "var(--warm-gray)" }}
              className="text-xs uppercase tracking-[0.2em] font-medium"
            >
              {a.label}
            </span>
          </div>

          <h2
            style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)" }}
            className="leading-tight mb-8"
          >
            <span
              style={{ fontFamily: "var(--font-playfair)", color: "var(--ink)" }}
              className="font-black"
            >
              {a.title}{" "}
            </span>
            <span
              style={{ fontFamily: "var(--font-playfair)", color: "var(--rust)" }}
              className="font-black italic"
            >
              {a.titleItalic}
            </span>
            <span
              style={{ fontFamily: "var(--font-playfair)", color: "var(--ink)" }}
              className="font-black"
            >
              {a.titleEnd}
            </span>
          </h2>

          <p
            style={{ fontFamily: "var(--font-dm)", color: "var(--ink)" }}
            className="text-base leading-relaxed opacity-75 mb-5"
          >
            {a.p1}
          </p>
          <p
            style={{ fontFamily: "var(--font-dm)", color: "var(--ink)" }}
            className="text-base leading-relaxed opacity-75 mb-10"
          >
            {a.p2}
          </p>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-px bg-[--ink]/10">
            {a.stats.map(({ num, label }) => (
              <div
                key={label}
                style={{ borderLeft: "2px solid var(--gold)" }}
                className="bg-[--cream] pl-5 py-5"
              >
                <p
                  style={{
                    fontFamily: "var(--font-playfair)",
                    color: "var(--ink)",
                    fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
                  }}
                  className="font-black leading-none mb-1"
                >
                  {num}
                </p>
                <p
                  style={{ fontFamily: "var(--font-dm)", color: "var(--warm-gray)" }}
                  className="text-xs uppercase tracking-widest"
                >
                  {label}
                </p>
              </div>
            ))}
          </div>
        </RevealOnScroll>

        {/* Right */}
        <RevealOnScroll delay={0.2}>
          <div className="relative">
            <div
              style={{ backgroundColor: "var(--ink)" }}
              className="relative p-10 md:p-12"
            >
              <span
                style={{
                  fontFamily: "var(--font-playfair)",
                  color: "var(--gold)",
                  opacity: 0.15,
                  lineHeight: 1,
                  fontSize: "8rem",
                }}
                className="absolute top-4 left-6 font-black select-none pointer-events-none"
                aria-hidden
              >
                &ldquo;
              </span>

              <p
                style={{
                  fontFamily: "var(--font-playfair)",
                  color: "var(--cream)",
                  fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)",
                }}
                className="italic leading-relaxed relative z-10 mb-6"
              >
                {a.quote}
              </p>

              <p
                style={{ fontFamily: "var(--font-dm)", color: "var(--gold)" }}
                className="text-xs uppercase tracking-[0.2em] font-medium"
              >
                {a.quoteAttr}
              </p>
            </div>

            {/* Decorative square — hidden on mobile to avoid overflow */}
            <div
              style={{ backgroundColor: "var(--gold)", width: 80, height: 80 }}
              className="absolute -bottom-5 -right-5 -z-10 hidden md:block"
              aria-hidden
            />
          </div>
        </RevealOnScroll>
      </div>
    </section>
  )
}
