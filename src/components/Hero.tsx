import CanIllustration from "./CanIllustration"
import { Sparkles } from "lucide-react"

type Props = { onCtaClick: () => void }

// Floating mandarin slice SVG
function MandarinSlice({
  size = 60,
  opacity = 0.9,
}: {
  size?: number
  opacity?: number
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 60 60"
      fill="none"
      style={{ opacity }}
    >
      <circle cx="30" cy="30" r="28" fill="#FF7A00" />
      <circle cx="30" cy="30" r="24" fill="#FF9A3C" />
      <circle cx="30" cy="30" r="20" fill="#FFC066" />
      <circle cx="30" cy="30" r="4" fill="#FFE0A0" />
      {[0, 51, 102, 153, 204, 255, 306].map((angle, i) => (
        <line
          key={i}
          x1="30"
          y1="30"
          x2={30 + 20 * Math.cos((angle * Math.PI) / 180)}
          y2={30 + 20 * Math.sin((angle * Math.PI) / 180)}
          stroke="#FF7A00"
          strokeWidth="1"
          opacity="0.6"
        />
      ))}
    </svg>
  )
}

// Ice cube SVG
function IceCube({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <rect
        x="2"
        y="8"
        width="28"
        height="28"
        rx="4"
        fill="rgba(180,220,255,0.25)"
        stroke="rgba(180,220,255,0.5)"
        strokeWidth="1"
      />
      <rect
        x="10"
        y="2"
        width="28"
        height="28"
        rx="4"
        fill="rgba(200,235,255,0.15)"
        stroke="rgba(200,235,255,0.4)"
        strokeWidth="1"
      />
      <line
        x1="2"
        y1="8"
        x2="10"
        y2="2"
        stroke="rgba(200,235,255,0.4)"
        strokeWidth="1"
      />
      <line
        x1="30"
        y1="8"
        x2="38"
        y2="2"
        stroke="rgba(200,235,255,0.4)"
        strokeWidth="1"
      />
      <line
        x1="30"
        y1="36"
        x2="38"
        y2="30"
        stroke="rgba(200,235,255,0.4)"
        strokeWidth="1"
      />
      <rect
        x="6"
        y="14"
        width="16"
        height="10"
        rx="2"
        fill="rgba(255,255,255,0.08)"
      />
    </svg>
  )
}

// Water drop
function Drop({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <path
        d="M10 2 C10 2 3 10 3 14 A7 7 0 0 0 17 14 C17 10 10 2 10 2Z"
        fill="rgba(180,220,255,0.4)"
        stroke="rgba(180,220,255,0.6)"
        strokeWidth="0.5"
      />
    </svg>
  )
}

export default function Hero({ onCtaClick }: Props) {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
      style={{
        background:
          "radial-gradient(ellipse at 60% 40%, rgba(245,130,32,0.25) 0%, rgba(26,26,26,0) 60%), linear-gradient(135deg, #111111 0%, #1A1A1A 40%, #0D0D0D 100%)",
      }}
    >
      {/* Floating decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Mandarin slices */}
        <div className="absolute float-anim" style={{ top: "12%", left: "8%" }}>
          <MandarinSlice size={70} opacity={0.7} />
        </div>
        <div
          className="absolute float-anim2"
          style={{ top: "25%", right: "10%" }}
        >
          <MandarinSlice size={50} opacity={0.5} />
        </div>
        <div
          className="absolute float-anim3"
          style={{ bottom: "30%", left: "5%" }}
        >
          <MandarinSlice size={45} opacity={0.4} />
        </div>
        <div
          className="absolute float-anim"
          style={{ bottom: "20%", right: "8%" }}
        >
          <MandarinSlice size={65} opacity={0.6} />
        </div>
        <div
          className="absolute float-anim2"
          style={{ top: "55%", left: "15%" }}
        >
          <MandarinSlice size={35} opacity={0.3} />
        </div>

        {/* Ice cubes */}
        <div
          className="absolute float-anim3"
          style={{ top: "40%", left: "3%", opacity: 0.6 }}
        >
          <IceCube size={44} />
        </div>
        <div
          className="absolute float-anim"
          style={{ top: "60%", right: "4%", opacity: 0.5 }}
        >
          <IceCube size={36} />
        </div>
        <div
          className="absolute float-anim2"
          style={{ top: "15%", right: "25%", opacity: 0.4 }}
        >
          <IceCube size={30} />
        </div>

        {/* Water drops */}
        <div className="absolute drip" style={{ top: "30%", left: "30%" }}>
          <Drop size={18} />
        </div>
        <div
          className="absolute drip"
          style={{ top: "45%", right: "35%", animationDelay: "1s" }}
        >
          <Drop size={14} />
        </div>
        <div
          className="absolute drip"
          style={{ top: "20%", left: "50%", animationDelay: "0.5s" }}
        >
          <Drop size={12} />
        </div>

        {/* Glow orb behind can */}
        <div
          className="absolute"
          style={{
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            width: "320px",
            height: "320px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(245,130,32,0.2) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
      </div>

      {/* Hero content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-8 items-center py-16">
        {/* Text column */}
        <div className="order-2 md:order-1 text-center md:text-left">
          {/* Eyebrow */}
          <div
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full"
            style={{
              backgroundColor: "rgba(245,130,32,0.15)",
              border: "1px solid rgba(245,130,32,0.4)",
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                backgroundColor: "#F58220",
                display: "inline-block",
              }}
            />
            <span
              style={{
                fontFamily: '"Barlow Condensed", sans-serif',
                fontWeight: 700,
                fontSize: "0.8rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#F58220",
              }}
            >
              Edición Limitada · Temporada 2026
            </span>
          </div>

          <h1
            style={{
              fontFamily: '"Barlow Condensed", sans-serif',
              fontWeight: 900,
              fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
              lineHeight: "1",
              color: "#fff",
              marginBottom: "1rem",
            }}
          >
            GIRA, ELIGE
            <br />
            <span
              style={{
                color: "#F58220",
                textShadow: "0 0 40px rgba(245,130,32,0.5)",
              }}
            >
              Y GANA
            </span>
            <br />
            CON MIKE'S
          </h1>

          <p
            style={{
              fontFamily: '"Barlow", sans-serif',
              fontSize: "1.1rem",
              color: "rgba(255,255,255,0.7)",
              lineHeight: 1.6,
              marginBottom: "2.5rem",
              maxWidth: 440,
            }}
          >
            La nueva Mike's Hard Naranja-Mandarina llegó con sabor explosivo y
            promos que no te puedes perder. Cítrico, refrescante y vibrante.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-center md:items-start">
            <button
              onClick={onCtaClick}
              className="relative overflow-hidden shine-sweep"
              style={{
                fontFamily: '"Barlow Condensed", sans-serif',
                fontWeight: 900,
                fontSize: "1.1rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                padding: "1rem 2.5rem",
                borderRadius: "50px",
                backgroundColor: "#F58220",
                color: "#1A1A1A",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 8px 30px rgba(245,130,32,0.4)",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.04)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              <Sparkles size={20} className="inline-block mr-2" /> Descubre tu
              promo
            </button>
            <div
              style={{
                color: "rgba(255,255,255,0.4)",
                fontSize: "0.85rem",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <span
                style={{
                  width: 1,
                  height: 32,
                  backgroundColor: "rgba(255,255,255,0.15)",
                }}
              />
              <span>Solo por tiempo limitado</span>
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-12 justify-center md:justify-start">
            {[
              ["5%", "ALC/VOL"],
              ["355ml", "Por lata"],
              ["0g", "Grasa"],
            ].map(([val, label]) => (
              <div key={label} className="text-center">
                <div
                  style={{
                    fontFamily: '"Barlow Condensed", sans-serif',
                    fontWeight: 900,
                    fontSize: "1.6rem",
                    color: "#F58220",
                  }}
                >
                  {val}
                </div>
                <div
                  style={{
                    fontFamily: '"Barlow", sans-serif',
                    fontSize: "0.7rem",
                    color: "rgba(255,255,255,0.4)",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Can column */}
        <div className="order-1 md:order-2 flex items-center justify-center">
          <div className="float-anim relative">
            {/* Glow ring */}
            <div
              className="glow-pulse absolute"
              style={{
                inset: "-20px",
                borderRadius: "50%",
                border: "2px solid rgba(245,130,32,0.3)",
              }}
            />
            <CanIllustration size={380} />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span
          style={{
            fontFamily: '"Barlow Condensed", sans-serif',
            fontSize: "0.75rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "#fff",
          }}
        >
          Scroll
        </span>
        <div
          style={{
            width: 1,
            height: 40,
            background:
              "linear-gradient(to bottom, rgba(245,130,32,0.8), transparent)",
          }}
        />
      </div>
    </section>
  )
}
