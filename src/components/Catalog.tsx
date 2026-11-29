import { useState } from "react"
import { Sparkles, GlassWater, Gift, ShoppingCart } from "lucide-react"
import CanIllustration from "./CanIllustration"
import type { Promo, CartItem } from "../App"

type Props = {
  activePromo: Promo | null
  onAddToCart: (item: Omit<CartItem, "qty">) => void
  onCartOpen: () => void
}

type Product = {
  id: number
  name: string
  subtitle: string
  price: number
  image: "can" | "sixpack" | "pack12" | "glass" | "cooler" | "cap" | "opener"
  category: "bebida" | "merch"
  badge?: string
  featured?: boolean
}

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Mike's Hard Naranja",
    subtitle: "Lata individual 355ml",
    price: 4990,
    image: "can",
    category: "bebida",
    featured: true,
    badge: "Nuevo",
  },
  {
    id: 2,
    name: "Mike's Hard Six-Pack",
    subtitle: "Pack 6 latas × 355ml",
    price: 26900,
    image: "sixpack",
    category: "bebida",
    featured: true,
    badge: "Más vendido",
  },
  {
    id: 3,
    name: "Mike's Hard Pack 12",
    subtitle: "Pack 12 latas × 355ml",
    price: 49900,
    image: "pack12",
    category: "bebida",
    featured: true,
    badge: "Mejor valor",
  },
  {
    id: 4,
    name: "Vaso Mike's Naranja",
    subtitle: "Vidrio oficial 500ml",
    price: 8990,
    image: "glass",
    category: "merch",
  },
  {
    id: 5,
    name: "Hielera Portátil",
    subtitle: "Naranja · 12 latas",
    price: 19900,
    image: "cooler",
    category: "merch",
  },
  {
    id: 6,
    name: "Gorra Mike's",
    subtitle: "Snapback edición naranja",
    price: 14900,
    image: "cap",
    category: "merch",
  },
  {
    id: 7,
    name: "Destapador Oficial",
    subtitle: "Metal · Edición limitada",
    price: 4500,
    image: "opener",
    category: "merch",
  },
]

// Mini product illustrations
function ProductImage({
  type,
  size = 120,
}: {
  type: Product["image"]
  size?: number
}) {
  if (type === "can") return <CanIllustration size={size * 2.2} />

  if (type === "sixpack")
    return (
      <div style={{ display: "flex", gap: 4, alignItems: "flex-end" }}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            style={{ transform: i % 2 === 1 ? "translateY(-6px)" : "none" }}
          >
            <CanIllustration size={size * 0.75} />
          </div>
        ))}
      </div>
    )

  if (type === "pack12")
    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 3,
          alignItems: "flex-end",
        }}
      >
        {Array.from({ length: 12 }, (_, i) => (
          <CanIllustration key={i} size={size * 0.5} />
        ))}
      </div>
    )

  if (type === "glass")
    return (
      <img
        src="/mikes-glass.png"
        alt="Vaso Mike's Naranja"
        style={{
          width: size * 0.7,
          height: size,
          objectFit: "contain",
          filter: "drop-shadow(0 10px 20px rgba(245,130,32,0.3))",
        }}
      />
    )

  if (type === "cooler")
    return (
      <img
        src="/mikes-cooler.png"
        alt="Hielera Portátil Mike's"
        style={{
          width: size * 1.2,
          height: size * 0.9,
          objectFit: "contain",
          filter: "drop-shadow(0 15px 25px rgba(245,130,32,0.25))",
        }}
      />
    )

  if (type === "cap")
    return (
      <img
        src="/mikes-cap.png"
        alt="Gorra Mike's"
        style={{
          width: size * 1.1,
          height: size * 0.8,
          objectFit: "contain",
          filter: "drop-shadow(0 12px 20px rgba(245,130,32,0.2))",
        }}
      />
    )

  // opener
  return (
    <img
      src="/mikes-opener.png"
      alt="Destapador Mike's"
      style={{
        width: size * 1.2,
        height: size * 0.7,
        objectFit: "contain",
        filter: "drop-shadow(0 8px 16px rgba(245,130,32,0.25))",
      }}
    />
  )
}

function ProductCard({
  product,
  onAdd,
  discountPct,
}: {
  product: Product
  onAdd: (p: Product) => void
  discountPct: number | null
}) {
  const [qty, setQty] = useState(1)

  const displayPrice = discountPct
    ? product.price * (1 - discountPct / 100)
    : product.price
  const fmtPrice = (p: number) => `$${Math.round(p).toLocaleString("es-CL")}`

  return (
    <div
      className="relative flex flex-col rounded-2xl overflow-hidden group"
      style={{
        backgroundColor: "#222222",
        border: product.featured
          ? "1px solid rgba(245,130,32,0.4)"
          : "1px solid rgba(255,255,255,0.06)",
        transition: "transform 0.2s, box-shadow 0.2s",
      }}
      onMouseEnter={(e) => {
        ;(e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"
        ;(e.currentTarget as HTMLElement).style.boxShadow =
          "0 16px 40px rgba(245,130,32,0.2)"
      }}
      onMouseLeave={(e) => {
        ;(e.currentTarget as HTMLElement).style.transform = "translateY(0)"
        ;(e.currentTarget as HTMLElement).style.boxShadow = "none"
      }}
    >
      {/* Badge */}
      {product.badge && (
        <div
          className="absolute top-3 left-3 z-10 px-2 py-1 rounded-md"
          style={{
            backgroundColor: "#F58220",
            fontFamily: '"Barlow Condensed", sans-serif',
            fontWeight: 700,
            fontSize: "0.7rem",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#1A1A1A",
          }}
        >
          {product.badge}
        </div>
      )}

      {/* Image area */}
      <div
        className="flex items-end justify-center px-6 pt-6 pb-4"
        style={{ minHeight: 160, backgroundColor: "rgba(0,0,0,0.2)" }}
      >
        <ProductImage
          type={product.image}
          size={
            product.image === "sixpack"
              ? 52
              : product.image === "pack12"
                ? 80
                : 100
          }
        />
      </div>

      {/* Info */}
      <div className="flex flex-col gap-3 p-4 flex-1">
        <div>
          <h3
            style={{
              fontFamily: '"Barlow Condensed", sans-serif',
              fontWeight: 700,
              fontSize: "1.1rem",
              color: "#fff",
              marginBottom: 2,
            }}
          >
            {product.name}
          </h3>
          <p
            style={{
              fontFamily: '"Barlow", sans-serif',
              fontSize: "0.82rem",
              color: "rgba(255,255,255,0.45)",
            }}
          >
            {product.subtitle}
          </p>
        </div>

        {/* Price */}
        <div className="flex items-end gap-2">
          <span
            style={{
              fontFamily: '"Barlow Condensed", sans-serif',
              fontWeight: 900,
              fontSize: "1.4rem",
              color: "#F58220",
            }}
          >
            {fmtPrice(displayPrice)}
          </span>
          {discountPct && (
            <span
              style={{
                fontFamily: '"Barlow", sans-serif',
                fontSize: "0.85rem",
                color: "rgba(255,255,255,0.35)",
                textDecoration: "line-through",
              }}
            >
              {fmtPrice(product.price)}
            </span>
          )}
        </div>

        {/* Qty selector + Add */}
        <div className="flex items-center gap-2 mt-auto">
          <div
            className="flex items-center rounded-lg overflow-hidden"
            style={{ border: "1px solid rgba(245,130,32,0.3)" }}
          >
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="px-3 py-2"
              style={{
                backgroundColor: "transparent",
                color: "#F58220",
                fontSize: "1rem",
                cursor: "pointer",
                fontWeight: 700,
                border: "none",
              }}
            >
              −
            </button>
            <span
              style={{
                fontFamily: '"Barlow Condensed", sans-serif',
                fontWeight: 700,
                fontSize: "0.95rem",
                color: "#fff",
                minWidth: 24,
                textAlign: "center",
              }}
            >
              {qty}
            </span>
            <button
              onClick={() => setQty((q) => q + 1)}
              className="px-3 py-2"
              style={{
                backgroundColor: "transparent",
                color: "#F58220",
                fontSize: "1rem",
                cursor: "pointer",
                fontWeight: 700,
                border: "none",
              }}
            >
              +
            </button>
          </div>
          <button
            onClick={() => {
              for (let i = 0; i < qty; i++) onAdd(product)
            }}
            className="flex-1 py-2 rounded-lg"
            style={{
              fontFamily: '"Barlow Condensed", sans-serif',
              fontWeight: 700,
              fontSize: "0.9rem",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              backgroundColor: "#F58220",
              color: "#1A1A1A",
              border: "none",
              cursor: "pointer",
              transition: "opacity 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            Agregar
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Catalog({
  activePromo,
  onAddToCart,
  onCartOpen,
}: Props) {
  const [filter, setFilter] = useState<"todos" | "bebida" | "merch">("todos")

  const discountPct = activePromo?.discount ?? null
  const filtered = PRODUCTS.filter(
    (p) => filter === "todos" || p.category === filter,
  )

  const handleAdd = (product: Product) => {
    onAddToCart({
      id: product.id,
      name: product.name,
      price: discountPct
        ? product.price * (1 - discountPct / 100)
        : product.price,
      image: product.image,
    })
  }

  return (
    <section
      id="store-section"
      className="min-h-screen py-24 px-4 sm:px-6"
      style={{ backgroundColor: "#1A1A1A", paddingTop: "100px" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Promo banner */}
        {activePromo && (
          <div
            className="mb-8 px-6 py-4 rounded-2xl flex items-center gap-4 flex-wrap"
            style={{
              background: `linear-gradient(135deg, ${activePromo.color}22 0%, rgba(26,26,26,0.8) 100%)`,
              border: `1px solid ${activePromo.color}55`,
            }}
          >
            <span style={{ display: "flex", color: activePromo.color }}>
              <Sparkles size={28} />
            </span>
            <div>
              <p
                style={{
                  fontFamily: '"Barlow Condensed", sans-serif',
                  fontWeight: 900,
                  fontSize: "1.1rem",
                  color: activePromo.color,
                }}
              >
                ¡{activePromo.title} aplicado!
              </p>
              <p
                style={{
                  fontFamily: '"Barlow", sans-serif',
                  fontSize: "0.88rem",
                  color: "rgba(255,255,255,0.65)",
                }}
              >
                {activePromo.description}
              </p>
            </div>
            <div
              className="ml-auto px-4 py-1 rounded-full"
              style={{
                backgroundColor: activePromo.color,
                fontFamily: '"Barlow Condensed", sans-serif',
                fontWeight: 700,
                fontSize: "0.8rem",
                color: "#1A1A1A",
              }}
            >
              PROMO ACTIVA
            </div>
          </div>
        )}

        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <p
              style={{
                fontFamily: '"Barlow Condensed", sans-serif',
                fontWeight: 700,
                fontSize: "0.8rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#F58220",
                marginBottom: 6,
              }}
            >
              Tienda Oficial
            </p>
            <h2
              style={{
                fontFamily: '"Barlow Condensed", sans-serif',
                fontWeight: 900,
                fontSize: "clamp(2rem, 4vw, 3rem)",
                color: "#fff",
                lineHeight: 1,
              }}
            >
              CATÁLOGO MIKE'S
            </h2>
          </div>

          {/* Filter tabs */}
          <div className="flex gap-2">
            {(["todos", "bebida", "merch"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  fontFamily: '"Barlow Condensed", sans-serif',
                  fontWeight: 700,
                  fontSize: "0.85rem",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  padding: "0.5rem 1.2rem",
                  borderRadius: "50px",
                  border:
                    filter === f ? "none" : "1px solid rgba(255,255,255,0.15)",
                  backgroundColor: filter === f ? "#F58220" : "transparent",
                  color: filter === f ? "#1A1A1A" : "rgba(255,255,255,0.5)",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                {f === "todos" ? (
                  "Todos"
                ) : f === "bebida" ? (
                  <>
                    <GlassWater size={16} /> Bebidas
                  </>
                ) : (
                  <>
                    <Gift size={16} /> Merch
                  </>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={handleAdd}
              discountPct={discountPct}
            />
          ))}
        </div>

        {/* Checkout footer */}
        <div
          className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-6 p-6 rounded-2xl"
          style={{
            backgroundColor: "#222222",
            border: "1px solid rgba(245,130,32,0.2)",
          }}
        >
          <div>
            <p
              style={{
                fontFamily: '"Barlow Condensed", sans-serif',
                fontWeight: 700,
                fontSize: "0.8rem",
                color: "rgba(255,255,255,0.4)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: 4,
              }}
            >
              ¿Listo para pedir?
            </p>
            <p
              style={{
                fontFamily: '"Barlow Condensed", sans-serif',
                fontWeight: 900,
                fontSize: "1.3rem",
                color: "#fff",
              }}
            >
              Revisa tu carrito antes de finalizar
            </p>
          </div>
          <button
            onClick={onCartOpen}
            style={{
              fontFamily: '"Barlow Condensed", sans-serif',
              fontWeight: 900,
              fontSize: "1rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              padding: "0.9rem 2.5rem",
              borderRadius: "50px",
              backgroundColor: "#F58220",
              color: "#1A1A1A",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 6px 20px rgba(245,130,32,0.35)",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.04)")
            }
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <ShoppingCart size={20} className="inline-block mr-2" /> Ver carrito
          </button>
        </div>
      </div>
    </section>
  )
}
