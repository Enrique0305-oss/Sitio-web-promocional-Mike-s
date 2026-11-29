import { useState } from "react"
import Header from "./components/Header"
import Hero from "./components/Hero"
import PromoSection from "./components/PromoSection"
import Catalog from "./components/Catalog"
import CartDrawer from "./components/CartDrawer"
import Footer from "./components/Footer"

export type Promo = {
  id: number
  title: string
  description: string
  badge: string
  color: string
  discount: number | null
}

export type CartItem = {
  id: number
  name: string
  price: number
  qty: number
  image: string
}

export default function App() {
  const [view, setView] = useState<"home" | "store">("home")
  const [activePromo, setActivePromo] = useState<Promo | null>(null)
  const [cart, setCart] = useState<CartItem[]>([])
  const [cartOpen, setCartOpen] = useState(false)

  const addToCart = (item: Omit<CartItem, "qty">) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id)
      if (existing)
        return prev.map((i) =>
          i.id === item.id ? { ...i, qty: i.qty + 1 } : i,
        )
      return [...prev, { ...item, qty: 1 }]
    })
    setCartOpen(true)
  }

  const updateQty = (id: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0),
    )
  }

  const cartCount = cart.reduce((s, i) => s + i.qty, 0)
  const cartSubtotal = cart.reduce((s, i) => s + i.price * i.qty, 0)

  const handlePromoRedeem = (promo: Promo) => {
    setActivePromo(promo)
    setView("store")
    setTimeout(() => {
      document
        .getElementById("store-section")
        ?.scrollIntoView({ behavior: "smooth" })
    }, 100)
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#1A1A1A" }}>
      <Header
        setView={setView}
        cartCount={cartCount}
        onCartOpen={() => setCartOpen(true)}
      />

      {view === "home" && (
        <>
          <Hero
            onCtaClick={() => {
              document
                .getElementById("promos-section")
                ?.scrollIntoView({ behavior: "smooth" })
            }}
          />
          <PromoSection onRedeem={handlePromoRedeem} />
        </>
      )}

      {view === "store" && (
        <Catalog
          activePromo={activePromo}
          onAddToCart={addToCart}
          onCartOpen={() => setCartOpen(true)}
        />
      )}

      <Footer />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        subtotal={cartSubtotal}
        onUpdateQty={updateQty}
        activePromo={activePromo}
      />
    </div>
  )
}
