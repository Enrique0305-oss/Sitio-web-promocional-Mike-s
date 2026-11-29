import { useState, useRef } from "react"
import { Ticket, ShoppingCart } from "lucide-react"
import type { Promo } from "../App"

type Props = { onRedeem: (promo: Promo) => void }

const PROMOS: Promo[] = [
  {
    id: 1,
    title: "20% OFF",
    description:
      "En tu próxima compra de cualquier pack de Mike's Hard Naranja",
    badge: "Ahorro directo",
    color: "#F58220",
    discount: 20,
  },
  {
    id: 2,
    title: "2×1",
    description: "Lleva dos six-packs de Mike's Naranja al precio de uno",
    badge: "Doble combo",
    color: "#FF6B00",
    discount: 50,
  },
  {
    id: 3,
    title: "ENVÍO GRATIS",
    description:
      "Sin costo de envío en tu primera compra, sin mínimo requerido",
    badge: "Shipping free",
    color: "#FFBE3D",
    discount: null,
  },
  {
    id: 4,
    title: "MERCH GRATIS",
    description: "Recibe un vaso oficial Mike's o una hielera portátil naranja",
    badge: "Regalo exclusivo",
    color: "#FF9A3C",
    discount: null,
  },
]

type ConfettiPiece = {
  id: number
  x: number
  color: string
  size: number
  delay: number
}

function Confetti({ pieces }: { pieces: ConfettiPiece[] }) {
  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl"
      style={{ zIndex: 20 }}
    >
      {pieces.map((p) => (
        <div
          key={p.id}
          className="absolute confetti-piece"
          style={{
            left: `${p.x}%`,
            top: 0,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: Math.random() > 0.5 ? "50%" : "2px",
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  )
}

function PromoCard({
  promo,
  onReveal,
  revealed,
  onRedeem,
}: {
  promo: Promo
  onReveal: () => void
  revealed: boolean
  onRedeem: (promo: Promo) => void
}) {
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([])
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const handleReveal = () => {
    if (revealed) return
    onReveal()
    // Spawn confetti
    const pieces: ConfettiPiece[] = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      x: Math.random() * 90 + 5,
      color: ["#F58220", "#FFBE3D", "#FF6B00", "#fff", "#FF9A3C"][i % 5],
      size: Math.random() * 6 + 4,
      delay: Math.random() * 0.3,
    }))
    setConfetti(pieces)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setConfetti([]), 1200)
  }

  return (
    <div
      className="flip-card"
      style={{ height: 320, cursor: revealed ? "default" : "pointer" }}
      onClick={handleReveal}
    >
      <div className={`flip-card-inner ${revealed ? "flipped" : ""}`}>
        {/* Front — hidden face */}
        <div
          className="flip-card-front flex flex-col items-center justify-center gap-4"
          style={{
            backgroundColor: "#222222",
            border: "2px solid rgba(245,130,32,0.3)",
          }}
        >
          {/* Card back pattern */}
          <div className="absolute inset-0 rounded-2xl overflow-hidden">
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage:
                  "repeating-linear-gradient(45deg, rgba(245,130,32,0.04) 0px, rgba(245,130,32,0.04) 1px, transparent 1px, transparent 20px)",
                backgroundSize: "28px 28px",
              }}
            />
          </div>
          <div className="relative z-10 flex flex-col items-center gap-3">
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: "50%",
                backgroundColor: "rgba(245,130,32,0.15)",
                border: "2px solid rgba(245,130,32,0.4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  fontFamily: "Pacifico, cursive",
                  fontSize: "1.4rem",
                  color: "#F58220",
                }}
              >
                m
              </span>
            </div>
            <p
              style={{
                fontFamily: '"Barlow Condensed", sans-serif',
                fontWeight: 700,
                fontSize: "0.85rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.5)",
              }}
            >
              Toca para revelar
            </p>
            <div style={{ display: "flex", gap: 4 }}>
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    backgroundColor: "rgba(245,130,32,0.4)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Back — revealed promo */}
        <div
          className="flip-card-back flex flex-col items-center justify-between p-6 relative overflow-hidden"
          style={{
            background: `radial-gradient(ellipse at top, ${promo.color}33 0%, #1a1a1a 70%)`,
            border: `2px solid ${promo.color}66`,
          }}
        >
          {confetti.length > 0 && <Confetti pieces={confetti} />}

          {/* Glow */}
          <div
            style={{
              position: "absolute",
              top: -20,
              left: "50%",
              transform: "translateX(-50%)",
              width: 120,
              height: 120,
              borderRadius: "50%",
              backgroundColor: promo.color,
              opacity: 0.15,
              filter: "blur(30px)",
            }}
          />

          <div className="relative z-10 flex flex-col items-center gap-3 text-center flex-1 justify-center">
            {/* Badge */}
            <span
              style={{
                fontFamily: '"Barlow Condensed", sans-serif',
                fontWeight: 700,
                fontSize: "0.72rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: promo.color,
                backgroundColor: `${promo.color}22`,
                border: `1px solid ${promo.color}55`,
                padding: "4px 12px",
                borderRadius: "20px",
              }}
            >
              {promo.badge}
            </span>

            {/* Main promo value */}
            <div
              style={{
                fontFamily: '"Barlow Condensed", sans-serif',
                fontWeight: 900,
                fontSize: promo.title.length > 4 ? "2.8rem" : "4rem",
                color: "#fff",
                lineHeight: 1,
                textShadow: `0 0 30px ${promo.color}`,
              }}
            >
              {promo.title}
            </div>

            <p
              style={{
                fontFamily: '"Barlow", sans-serif',
                fontSize: "0.88rem",
                color: "rgba(255,255,255,0.7)",
                lineHeight: 1.5,
              }}
            >
              {promo.description}
            </p>
          </div>

          {/* CTA */}
          <button
            onClick={(e) => {
              e.stopPropagation()
              onRedeem(promo)
            }}
            className="relative z-10 w-full"
            style={{
              fontFamily: '"Barlow Condensed", sans-serif',
              fontWeight: 900,
              fontSize: "1rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              padding: "0.75rem",
              borderRadius: "12px",
              backgroundColor: promo.color,
              color: "#1A1A1A",
              border: "none",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.03)")
            }
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <ShoppingCart size={18} className="inline-block mr-2" /> Canjear
            ahora
          </button>
        </div>
      </div>
    </div>
  )
}

export default function PromoSection({ onRedeem }: Props) {
  const [revealed, setRevealed] = useState<Set<number>>(new Set())

  const handleReveal = (id: number) => {
    setRevealed((prev) => new Set([...prev, id]))
  }

  return (
    <section
      id="promos-section"
      className="relative py-24 px-4 sm:px-6 overflow-hidden"
      style={{ backgroundColor: "#111111" }}
    >
      {/* Top wave divider */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{
          height: 60,
          background: "linear-gradient(to bottom, #1A1A1A, #111111)",
        }}
      />

      {/* Background texture */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(245,130,32,0.06) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          pointerEvents: "none",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <div
            className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full"
            style={{
              border: "1px solid rgba(245,130,32,0.4)",
              backgroundColor: "rgba(245,130,32,0.08)",
            }}
          >
            <span
              style={{
                fontFamily: '"Barlow Condensed", sans-serif',
                fontWeight: 700,
                fontSize: "0.8rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#F58220",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <Ticket size={16} /> Premio instantáneo
            </span>
          </div>
          <h2
            style={{
              fontFamily: '"Barlow Condensed", sans-serif',
              fontWeight: 900,
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              color: "#fff",
              marginBottom: "1rem",
            }}
          >
            ELIGE TU CARTA
            <br />
            <span style={{ color: "#F58220" }}>Y REVELA TU PROMO</span>
          </h2>
          <p
            style={{
              fontFamily: '"Barlow", sans-serif',
              color: "rgba(255,255,255,0.55)",
              fontSize: "1.05rem",
              maxWidth: 500,
              margin: "0 auto",
            }}
          >
            Cada carta esconde una sorpresa exclusiva. Toca para voltear y
            descubrir tu promoción especial.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROMOS.map((promo) => (
            <PromoCard
              key={promo.id}
              promo={promo}
              revealed={revealed.has(promo.id)}
              onReveal={() => handleReveal(promo.id)}
              onRedeem={onRedeem}
            />
          ))}
        </div>

        {/* Footer note */}
        <p
          className="text-center mt-10"
          style={{
            fontFamily: '"Barlow", sans-serif',
            fontSize: "0.78rem",
            color: "rgba(255,255,255,0.3)",
          }}
        >
          * Promociones válidas hasta agotar stock. Una promo por cliente. Solo
          mayores de 18 años.
        </p>
      </div>
    </section>
  )
}
