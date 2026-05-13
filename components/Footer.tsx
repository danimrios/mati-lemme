import type { Dictionary } from "@/dictionaries"

interface FooterProps {
  dict: Dictionary
}

export default function Footer({ dict }: FooterProps) {
  const f = dict.footer
  return (
    <footer
      style={{
        backgroundColor: "#0E0D0B",
        borderTop: "1px solid rgba(201,168,76,0.15)",
      }}
      className="py-8 px-6"
    >
      <div className="max-w-[1100px] mx-auto flex flex-col sm:grid sm:grid-cols-3 gap-4 items-center text-center sm:text-left">
        {/* Logo */}
        <p
          style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
          className="font-bold text-lg"
        >
          Matías Lemme
        </p>

        {/* Center */}
        <p
          style={{ fontFamily: "var(--font-dm)", color: "var(--cream)" }}
          className="text-xs uppercase tracking-widest opacity-35 text-center"
        >
          {f.copy}
        </p>

        {/* Right */}
        <a
          href="https://instagram.com/dmg.media"
          target="_blank"
          rel="noopener noreferrer"
          style={{ fontFamily: "var(--font-dm)", color: "var(--gold)" }}
          className="text-xs uppercase tracking-widest hover:opacity-75 transition-opacity sm:text-right"
        >
          {f.ig}
        </a>
      </div>
    </footer>
  )
}
