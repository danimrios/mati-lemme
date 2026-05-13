import type { Dictionary } from "@/dictionaries"
import RevealOnScroll from "./RevealOnScroll"

interface HeroProps {
  dict: Dictionary
  heroBgImage?: string
}

export default function Hero({ dict, heroBgImage }: HeroProps) {
  const h = dict.hero
  return (
    <section className="min-h-screen flex flex-col lg:flex-row pt-16">
      {/* Left column */}
      <div
        style={{ backgroundColor: "var(--cream)" }}
        className="flex-1 flex items-center px-8 md:px-12 lg:px-16 py-16 lg:py-0"
      >
        <RevealOnScroll className="max-w-xl w-full">
          {/* Eyebrow */}
          <div className="flex items-center gap-4 mb-6">
            <div style={{ backgroundColor: "var(--gold)" }} className="h-px w-12 shrink-0" />
            <span
              style={{ fontFamily: "var(--font-dm)", color: "var(--warm-gray)" }}
              className="text-xs uppercase tracking-[0.2em] font-medium"
            >
              {h.eyebrow}
            </span>
          </div>

          {/* Name */}
          <h1 className="mb-4 leading-none">
            <span
              style={{
                fontFamily: "var(--font-playfair)",
                color: "var(--ink)",
                fontSize: "clamp(2.8rem, 7vw, 6rem)",
              }}
              className="block font-black"
            >
              {h.firstName}
            </span>
            <span
              style={{
                fontFamily: "var(--font-playfair)",
                color: "var(--rust)",
                fontSize: "clamp(2.8rem, 7vw, 6rem)",
              }}
              className="block font-black italic"
            >
              {h.lastName}
            </span>
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontFamily: "var(--font-bebas)",
              color: "var(--warm-gray)",
              fontSize: "clamp(1.2rem, 3vw, 1.8rem)",
            }}
            className="tracking-widest mb-6"
          >
            {h.subtitle}
          </p>

          {/* Description */}
          <p
            style={{ fontFamily: "var(--font-dm)", color: "var(--ink)" }}
            className="text-base leading-relaxed mb-10 opacity-80"
          >
            {h.description}
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contacto"
              style={{
                backgroundColor: "var(--ink)",
                color: "var(--cream)",
                fontFamily: "var(--font-dm)",
              }}
              className="px-7 py-3.5 text-sm font-medium uppercase tracking-wider transition-colors duration-200 hover:bg-[--rust] text-center"
            >
              {h.ctaPrimary}
            </a>
            <a
              href="#servicios"
              style={{
                border: "1.5px solid var(--ink)",
                color: "var(--ink)",
                fontFamily: "var(--font-dm)",
              }}
              className="px-7 py-3.5 text-sm font-medium uppercase tracking-wider transition-colors duration-200 hover:bg-[--ink] hover:text-[--cream] text-center"
            >
              {h.ctaSecondary}
            </a>
          </div>
        </RevealOnScroll>
      </div>

      {/* Right column */}
      {/* TODO: reemplazar fondo con foto de Mati cuando esté disponible */}
      <div
        style={{
          backgroundColor: "var(--ink)",
          backgroundImage: heroBgImage ? `url(${heroBgImage})` : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        className="relative w-full lg:w-[45%] min-h-[280px] lg:min-h-0 overflow-hidden"
      >
        {/* Grid lines */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(201,168,76,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.06) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Giant initials */}
        <div className="absolute inset-0 flex items-center justify-center select-none" aria-hidden>
          <span
            style={{
              fontFamily: "var(--font-playfair)",
              color: "var(--gold)",
              opacity: 0.12,
              fontSize: "clamp(8rem, 22vw, 22rem)",
              lineHeight: 1,
            }}
            className="font-black"
          >
            ML
          </span>
        </div>

        {/* Bottom info */}
        <div className="absolute bottom-0 left-0 p-8">
          <span
            style={{
              backgroundColor: "var(--gold)",
              color: "var(--ink)",
              fontFamily: "var(--font-dm)",
            }}
            className="inline-block text-xs font-medium uppercase tracking-widest px-3 py-1 mb-4"
          >
            {h.location}
          </span>
          <p
            style={{
              fontFamily: "var(--font-bebas)",
              color: "var(--cream)",
              fontSize: "clamp(2.4rem, 6vw, 5rem)",
            }}
            className="leading-none"
          >
            {h.experience}
          </p>
          <p
            style={{ fontFamily: "var(--font-dm)", color: "var(--cream)" }}
            className="text-xs uppercase tracking-widest opacity-50 mt-1"
          >
            {h.experienceSub}
          </p>
        </div>
      </div>
    </section>
  )
}
