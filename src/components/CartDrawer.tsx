import { X, Trash2 } from "lucide-react"
import type { CartItem, Promo } from "../App"
import CanIllustration from "./CanIllustration"

type Props = {
  open: boolean
  onClose: () => void
  items: CartItem[]
  subtotal: number
  onUpdateQty: (id: number, delta: number) => void
  activePromo: Promo | null
}

function MiniCan() {
  return <CanIllustration size={70} />
}

function ItemIcon({ image }: { image: string }) {
  if (image === "can") return <MiniCan />
  return (
    <div
      style={{
        width: 40,
        height: 40,
        borderRadius: 8,
        backgroundColor: "rgba(245,130,32,0.2)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "1.2rem",
      }}
    >
      {image === "sixpack"
        ? "🍺"
        : image === "pack12"
          ? "📦"
          : image === "glass"
            ? "🥃"
            : image === "cooler"
              ? "🧊"
              : image === "cap"
                ? "🧢"
                : "🔩"}
    </div>
  )
}

export default function CartDrawer({
  open,
  onClose,
  items,
  subtotal,
  onUpdateQty,
  activePromo,
}: Props) {
  const discountAmount = activePromo?.discount
    ? (subtotal * (activePromo.discount / 100)) /
      (1 - activePromo.discount / 100)
    : 0
  const originalTotal = subtotal + discountAmount

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 80,
          backgroundColor: "rgba(0,0,0,0.6)",
          backdropFilter: "blur(4px)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transition: "opacity 0.3s",
        }}
      />

      {/* Drawer */}
      <div
        className={`cart-drawer ${open ? "open" : ""}`}
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          bottom: 0,
          width: "100%",
          maxWidth: 420,
          zIndex: 90,
          backgroundColor: "#181818",
          borderLeft: "1px solid rgba(245,130,32,0.2)",
          display: "flex",
          flexDirection: "column",
          boxShadow: open ? "-20px 0 60px rgba(0,0,0,0.5)" : "none",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-5"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}
        >
          <div>
            <h2
              style={{
                fontFamily: '"Barlow Condensed", sans-serif',
                fontWeight: 900,
                fontSize: "1.4rem",
                color: "#fff",
              }}
            >
              Tu Carrito
            </h2>
            <p
              style={{
                fontFamily: '"Barlow", sans-serif',
                fontSize: "0.82rem",
                color: "rgba(255,255,255,0.4)",
              }}
            >
              {items.length === 0
                ? "Vacío"
                : `${items.reduce((s, i) => s + i.qty, 0)} producto${
                    items.reduce((s, i) => s + i.qty, 0) !== 1 ? "s" : ""
                  }`}
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              padding: 8,
              borderRadius: "50%",
              backgroundColor: "rgba(255,255,255,0.06)",
              border: "none",
              cursor: "pointer",
            }}
          >
            <X size={18} color="#fff" />
          </button>
        </div>

        {/* Active promo chip */}
        {activePromo && (
          <div
            className="mx-6 mt-4 px-4 py-2 rounded-xl flex items-center gap-3"
            style={{
              backgroundColor: `${activePromo.color}18`,
              border: `1px solid ${activePromo.color}44`,
            }}
          >
            <span>🎉</span>
            <span
              style={{
                fontFamily: '"Barlow Condensed", sans-serif',
                fontWeight: 700,
                fontSize: "0.9rem",
                color: activePromo.color,
              }}
            >
              {activePromo.title} aplicado
            </span>
          </div>
        )}

        {/* Items list */}
        <div
          className="flex-1 overflow-y-auto px-6 py-4"
          style={{ gap: 12, display: "flex", flexDirection: "column" }}
        >
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-6 opacity-40">
              <div style={{ fontSize: "3rem" }}>🛒</div>
              <p
                style={{
                  fontFamily: '"Barlow Condensed", sans-serif',
                  fontSize: "1.1rem",
                  color: "#fff",
                }}
              >
                Tu carrito está vacío
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 p-3 rounded-xl"
                style={{
                  backgroundColor: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                {/* Item icon */}
                <div
                  style={{
                    flexShrink: 0,
                    width: 44,
                    height: 44,
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <ItemIcon image={item.image} />
                </div>

                {/* Name + price */}
                <div className="flex-1 min-w-0">
                  <p
                    style={{
                      fontFamily: '"Barlow Condensed", sans-serif',
                      fontWeight: 700,
                      fontSize: "1rem",
                      color: "#fff",
                      marginBottom: 2,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {item.name}
                  </p>
                  <p
                    style={{
                      fontFamily: '"Barlow", sans-serif',
                      fontSize: "0.82rem",
                      color: "#F58220",
                      fontWeight: 600,
                    }}
                  >
                    ${Math.round(item.price).toLocaleString("es-CL")}
                  </p>
                </div>

                {/* Qty controls */}
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onUpdateQty(item.id, -1)}
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: 6,
                      backgroundColor: "rgba(245,130,32,0.15)",
                      border: "1px solid rgba(245,130,32,0.3)",
                      color: "#F58220",
                      fontSize: "1rem",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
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
                      minWidth: 20,
                      textAlign: "center",
                    }}
                  >
                    {item.qty}
                  </span>
                  <button
                    onClick={() => onUpdateQty(item.id, 1)}
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: 6,
                      backgroundColor: "rgba(245,130,32,0.15)",
                      border: "1px solid rgba(245,130,32,0.3)",
                      color: "#F58220",
                      fontSize: "1rem",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                    }}
                  >
                    +
                  </button>
                </div>

                {/* Remove */}
                <button
                  onClick={() => {
                    for (let i = 0; i < item.qty; i++)
                      onUpdateQty(item.id, -item.qty)
                  }}
                  style={{
                    padding: 4,
                    backgroundColor: "transparent",
                    border: "none",
                    cursor: "pointer",
                    opacity: 0.4,
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.4")}
                >
                  <Trash2 size={14} color="#ff4444" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div
            className="px-6 py-6"
            style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
          >
            {/* Price breakdown */}
            <div className="flex flex-col gap-2 mb-4">
              {activePromo && discountAmount > 0 && (
                <>
                  <div className="flex justify-between">
                    <span
                      style={{
                        fontFamily: '"Barlow", sans-serif',
                        fontSize: "0.9rem",
                        color: "rgba(255,255,255,0.5)",
                      }}
                    >
                      Subtotal
                    </span>
                    <span
                      style={{
                        fontFamily: '"Barlow Condensed", sans-serif',
                        fontSize: "0.95rem",
                        color: "rgba(255,255,255,0.5)",
                        textDecoration: "line-through",
                      }}
                    >
                      ${Math.round(originalTotal).toLocaleString("es-CL")}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span
                      style={{
                        fontFamily: '"Barlow", sans-serif',
                        fontSize: "0.9rem",
                        color: activePromo.color,
                      }}
                    >
                      Descuento {activePromo.badge}
                    </span>
                    <span
                      style={{
                        fontFamily: '"Barlow Condensed", sans-serif',
                        fontSize: "0.95rem",
                        color: activePromo.color,
                      }}
                    >
                      −${Math.round(discountAmount).toLocaleString("es-CL")}
                    </span>
                  </div>
                </>
              )}
              <div
                className="flex justify-between pt-2"
                style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
              >
                <span
                  style={{
                    fontFamily: '"Barlow Condensed", sans-serif',
                    fontWeight: 700,
                    fontSize: "1.1rem",
                    color: "#fff",
                  }}
                >
                  Total
                </span>
                <span
                  style={{
                    fontFamily: '"Barlow Condensed", sans-serif',
                    fontWeight: 900,
                    fontSize: "1.3rem",
                    color: "#F58220",
                  }}
                >
                  ${Math.round(subtotal).toLocaleString("es-CL")}
                </span>
              </div>
            </div>

            <button
              style={{
                width: "100%",
                fontFamily: '"Barlow Condensed", sans-serif',
                fontWeight: 900,
                fontSize: "1.1rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                padding: "1rem",
                borderRadius: "14px",
                backgroundColor: "#F58220",
                color: "#1A1A1A",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 8px 24px rgba(245,130,32,0.35)",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.02)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              Finalizar compra →
            </button>
            <p
              className="text-center mt-3"
              style={{
                fontFamily: '"Barlow", sans-serif',
                fontSize: "0.78rem",
                color: "rgba(255,255,255,0.3)",
              }}
            >
              Pago seguro · Despacho a todo Chile
            </p>
          </div>
        )}
      </div>
    </>
  )
}
