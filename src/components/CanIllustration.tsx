export default function CanIllustration({ size = 280 }: { size?: number }) {
  // Ajustamos el ancho y el alto proporcionalmente
  const w = size * 0.45
  const h = size

  return (
    <img
      src="/mikes-can.png"
      alt="Mike's Hard Tangerine Lemonade"
      width={w}
      height={h}
      style={{
        objectFit: "contain",
        filter: "drop-shadow(0 20px 60px rgba(245,130,32,0.6))",
      }}
    />
  )
}
