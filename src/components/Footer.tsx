import { Mail, Phone, MapPin, Clock, AlertTriangle } from "lucide-react"

export default function Footer() {
  const socials = [
    {
      label: "Instagram",
      icon: (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#F58220"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
      href: "#",
    },
    {
      label: "TikTok",
      icon: (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#F58220"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
        </svg>
      ),
      href: "#",
    },
    {
      label: "Facebook",
      icon: (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#F58220"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      ),
      href: "#",
    },
    {
      label: "Twitter/X",
      icon: (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#F58220"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
          <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
        </svg>
      ),
      href: "#",
    },
  ]

  return (
    <footer
      style={{
        backgroundColor: "#0D0D0D",
        borderTop: "1px solid rgba(245,130,32,0.15)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Logo + tagline */}
          {/* Logo */}
          <div>
            <div className="mb-4">
              <img
                src="/mikes-logo.png"
                alt="Mike's Original Logo"
                style={{ height: "48px", objectFit: "contain" }}
              />
            </div>
            <p
              style={{
                fontFamily: '"Barlow", sans-serif',
                fontSize: "0.9rem",
                color: "rgba(255,255,255,0.4)",
                lineHeight: 1.7,
                maxWidth: 280,
              }}
            >
              El sabor de la buena noche. Mike's Hard Tangerine Lemonade —
              refrescante, vibrante y sin drama.
            </p>
            {/* Social */}
            <div className="flex gap-3 mt-6">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 10,
                    backgroundColor: "rgba(245,130,32,0.12)",
                    border: "1px solid rgba(245,130,32,0.25)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1rem",
                    textDecoration: "none",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    ;(e.currentTarget as HTMLElement).style.backgroundColor =
                      "rgba(245,130,32,0.25)"
                    ;(e.currentTarget as HTMLElement).style.transform =
                      "translateY(-2px)"
                  }}
                  onMouseLeave={(e) => {
                    ;(e.currentTarget as HTMLElement).style.backgroundColor =
                      "rgba(245,130,32,0.12)"
                    ;(e.currentTarget as HTMLElement).style.transform =
                      "translateY(0)"
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4
              style={{
                fontFamily: '"Barlow Condensed", sans-serif',
                fontWeight: 700,
                fontSize: "0.85rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#F58220",
                marginBottom: "1rem",
              }}
            >
              Explorar
            </h4>
            {[
              "Inicio",
              "Promociones",
              "Tienda",
              "Sobre Mike's",
              "Blog de sabores",
              "Recetas",
            ].map((link) => (
              <div key={link} className="mb-2">
                <a
                  href="#"
                  style={{
                    fontFamily: '"Barlow", sans-serif',
                    fontSize: "0.9rem",
                    color: "rgba(255,255,255,0.45)",
                    textDecoration: "none",
                    transition: "color 0.15s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "rgba(255,255,255,0.45)")
                  }
                >
                  {link}
                </a>
              </div>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4
              style={{
                fontFamily: '"Barlow Condensed", sans-serif',
                fontWeight: 700,
                fontSize: "0.85rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#F58220",
                marginBottom: "1rem",
              }}
            >
              Contacto
            </h4>
            <div className="flex flex-col gap-3">
              {[
                {
                  icon: <Mail size={16} color="#F58220" />,
                  text: "hola@mikeshard.cl",
                },
                {
                  icon: <Phone size={16} color="#F58220" />,
                  text: "+56 2 2345 6789",
                },
                {
                  icon: <MapPin size={16} color="#F58220" />,
                  text: "Av. Providencia 1234, Santiago",
                },
                {
                  icon: <Clock size={16} color="#F58220" />,
                  text: "Lun–Vie 9:00–18:00",
                },
              ].map(({ icon, text }) => (
                <div
                  key={text}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    fontFamily: '"Barlow", sans-serif',
                    fontSize: "0.88rem",
                    color: "rgba(255,255,255,0.45)",
                  }}
                >
                  <span style={{ fontSize: "1rem" }}>{icon}</span>
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            height: 1,
            backgroundColor: "rgba(255,255,255,0.06)",
            marginBottom: "1.5rem",
          }}
        />

        {/* Legal */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p
            style={{
              fontFamily: '"Barlow", sans-serif',
              fontSize: "0.78rem",
              color: "rgba(255,255,255,0.25)",
              textAlign: "center",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <AlertTriangle size={16} color="#F58220" />{" "}
            <span>
              <strong style={{ color: "rgba(255,255,255,0.4)" }}>
                Tomar bebidas alcohólicas en exceso es dañino para la salud.
              </strong>{" "}
              Venta y consumo prohibido a menores de 18 años.
            </span>
          </p>
          <div
            style={{
              fontFamily: '"Barlow", sans-serif',
              fontSize: "0.75rem",
              color: "rgba(255,255,255,0.2)",
              whiteSpace: "nowrap",
            }}
          >
            © 2026 Mike's Hard Lemonade Co. · Todos los derechos reservados.
          </div>
        </div>
      </div>
    </footer>
  )
}
