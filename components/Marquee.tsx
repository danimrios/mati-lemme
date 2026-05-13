import type { Dictionary } from "@/dictionaries"

interface MarqueeProps {
  dict: Dictionary
}

export default function Marquee({ dict }: MarqueeProps) {
  const items = dict.marquee.items.flatMap((text, i) => [
    { text, highlight: i % 2 === 0 },
    { text: "·", highlight: i % 2 !== 0 },
  ])

  const track = (
    <>
      {items.map((item, i) => (
        <span
          key={i}
          style={{
            fontFamily: "var(--font-bebas)",
            color: item.highlight ? "var(--gold)" : "rgba(245,240,232,0.55)",
            letterSpacing: "0.15em",
          }}
          className="text-2xl md:text-3xl mx-4 whitespace-nowrap"
        >
          {item.text}
        </span>
      ))}
    </>
  )

  return (
    <div
      style={{ backgroundColor: "var(--ink)" }}
      className="py-5 overflow-hidden"
      aria-hidden
    >
      <div className="flex animate-marquee w-max">
        {track}
        {track}
      </div>
    </div>
  )
}
