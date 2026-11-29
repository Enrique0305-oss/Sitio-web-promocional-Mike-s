import { ShoppingCart, Menu, X } from "lucide-react"
import { useState } from "react"

type Props = {
  setView: (v: "home" | "store") => void
  cartCount: number
  onCartOpen: () => void
}

export default function Header({ setView, cartCount, onCartOpen }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)

  const nav = [
    {
      label: "Inicio",
      action: () => {
        setView("home")
        setMenuOpen(false)
      },
    },
    {
      label: "Promos",
      action: () => {
        setView("home")
        setMenuOpen(false)
        setTimeout(
          () =>
            document
              .getElementById("promos-section")
              ?.scrollIntoView({ behavior: "smooth" }),
          100,
        )
      },
    },
    {
      label: "Tienda",
      action: () => {
        setView("store")
        setMenuOpen(false)
      },
    },
  ]

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        backgroundColor: "rgba(26,26,26,0.92)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(245,130,32,0.2)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => setView("home")}
          className="flex items-center group"
        >
          <img
            src="/mikes-logo.png"
            alt="Mike's Original Logo"
            style={{ height: "40px", objectFit: "contain" }}
          />
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {nav.map((item) => (
            <button
              key={item.label}
              onClick={item.action}
              style={{
                fontFamily: '"Barlow Condensed", sans-serif',
                fontWeight: 700,
                fontSize: "1rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#fff",
                opacity: 0.8,
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                ;(e.target as HTMLElement).style.color = "#F58220"
                ;(e.target as HTMLElement).style.opacity = "1"
              }}
              onMouseLeave={(e) => {
                ;(e.target as HTMLElement).style.color = "#fff"
                ;(e.target as HTMLElement).style.opacity = "0.8"
              }}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Cart + Mobile Menu */}
        <div className="flex items-center gap-4">
          <button
            onClick={onCartOpen}
            className="relative p-2 rounded-full"
            style={{
              backgroundColor: "rgba(245,130,32,0.15)",
              border: "1px solid rgba(245,130,32,0.4)",
            }}
          >
            <ShoppingCart size={20} color="#F58220" />
            {cartCount > 0 && (
              <span
                className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold"
                style={{
                  backgroundColor: "#F58220",
                  color: "#1A1A1A",
                  fontFamily: '"Barlow Condensed", sans-serif',
                }}
              >
                {cartCount}
              </span>
            )}
          </button>
          <button
            className="md:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? (
              <X size={22} color="#F58220" />
            ) : (
              <Menu size={22} color="#fff" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="md:hidden"
          style={{
            backgroundColor: "#1A1A1A",
            borderTop: "1px solid rgba(245,130,32,0.2)",
          }}
        >
          {nav.map((item) => (
            <button
              key={item.label}
              onClick={item.action}
              className="block w-full text-left px-6 py-4"
              style={{
                fontFamily: '"Barlow Condensed", sans-serif',
                fontWeight: 700,
                fontSize: "1.2rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#fff",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  )
}
