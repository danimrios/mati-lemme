"use client"

import { useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import type { Dictionary } from "@/dictionaries"

interface NavbarProps {
  dict: Dictionary
}

const langs = [
  { code: "es", flag: "🇦🇷", label: "Español" },
  { code: "en", flag: "🇺🇸", label: "English" },
  { code: "pt", flag: "🇧🇷", label: "Português" },
]

export default function Navbar({ dict }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()

  const currentLang = pathname.split("/")[1] || "es"

  const links = [
    { label: dict.nav.about, href: "#sobre" },
    { label: dict.nav.services, href: "#servicios" },
    { label: dict.nav.philosophy, href: "#filosofia" },
    { label: dict.nav.results, href: "#casos" },
    { label: dict.nav.portfolio, href: "#portfolio" },
    { label: dict.nav.contact, href: "#contacto" },
  ]

  function switchLang(lang: string) {
    const segments = pathname.split("/")
    segments[1] = lang
    router.push(segments.join("/"))
    setIsOpen(false)
  }

  return (
    <nav
      style={{ backgroundColor: "rgba(245,240,232,0.92)" }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-[#1A1814]/10"
    >
      <div className="max-w-[1100px] mx-auto px-6 h-16 flex items-center justify-between gap-6">
        {/* Logo */}
        <a
          href="#"
          style={{ fontFamily: "var(--font-bebas)", color: "var(--ink)" }}
          className="text-2xl tracking-widest shrink-0"
        >
          ML
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-7 flex-1 justify-center">
          {links.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                style={{ fontFamily: "var(--font-dm)", color: "var(--warm-gray)" }}
                className="text-sm uppercase tracking-wider hover:text-[--ink] transition-colors duration-200 whitespace-nowrap"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop flag selector */}
        <div
          className="hidden md:flex items-center gap-2 shrink-0 pl-4"
          style={{ borderLeft: "1px solid rgba(122,114,104,0.25)" }}
        >
          {langs.map(({ code, flag, label }) => {
            const isActive = currentLang === code
            return (
              <div key={code} className="relative group">
                <button
                  onClick={() => switchLang(code)}
                  aria-label={`Cambiar idioma a ${label}`}
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    background: "transparent",
                    fontSize: "1.3rem",
                    lineHeight: 1,
                    cursor: "pointer",
                    border: "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    outline: isActive ? "2px solid var(--gold)" : "none",
                    outlineOffset: "2px",
                    opacity: isActive ? 1 : 0.45,
                    transform: isActive ? "scale(1.15)" : "scale(1)",
                    transition: "opacity 0.15s, transform 0.15s",
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.opacity = "0.85"
                      e.currentTarget.style.transform = "scale(1.08)"
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.opacity = "0.45"
                      e.currentTarget.style.transform = "scale(1)"
                    }
                  }}
                >
                  {flag}
                </button>
                {/* Tooltip */}
                <span
                  className="absolute top-[110%] left-1/2 -translate-x-1/2 whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                  style={{
                    backgroundColor: "var(--ink)",
                    color: "var(--cream)",
                    fontSize: "0.65rem",
                    padding: "0.2rem 0.5rem",
                    borderRadius: "4px",
                    fontFamily: "var(--font-dm)",
                    zIndex: 10,
                  }}
                >
                  {label}
                </span>
              </div>
            )
          })}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 shrink-0"
          onClick={() => setIsOpen((o) => !o)}
          aria-label="Menú"
        >
          <span
            style={{ backgroundColor: "var(--ink)" }}
            className={`block h-0.5 w-6 transition-all duration-200 ${isOpen ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            style={{ backgroundColor: "var(--ink)" }}
            className={`block h-0.5 w-6 transition-all duration-200 ${isOpen ? "opacity-0" : ""}`}
          />
          <span
            style={{ backgroundColor: "var(--ink)" }}
            className={`block h-0.5 w-6 transition-all duration-200 ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </div>

      {/* Mobile dropdown */}
      {isOpen && (
        <div
          style={{ backgroundColor: "var(--cream)", borderTop: "1px solid rgba(26,24,20,0.08)" }}
          className="md:hidden py-6 px-6"
        >
          <ul className="flex flex-col items-center gap-5 mb-6">
            {links.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setIsOpen(false)}
                  style={{ fontFamily: "var(--font-dm)", color: "var(--ink)" }}
                  className="text-sm uppercase tracking-wider"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile flag selector */}
          <div
            className="flex items-center justify-center gap-4 pt-4"
            style={{ borderTop: "1px solid rgba(26,24,20,0.08)" }}
          >
            {langs.map(({ code, flag, label }) => {
              const isActive = currentLang === code
              return (
                <button
                  key={code}
                  onClick={() => switchLang(code)}
                  aria-label={`Cambiar idioma a ${label}`}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    background: "transparent",
                    fontSize: "1.4rem",
                    lineHeight: 1,
                    cursor: "pointer",
                    border: "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    outline: isActive ? "2px solid var(--gold)" : "none",
                    outlineOffset: "2px",
                    opacity: isActive ? 1 : 0.45,
                    transform: isActive ? "scale(1.1)" : "scale(1)",
                  }}
                >
                  {flag}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </nav>
  )
}
