// generateDonutImage.ts
interface DonutSegment {
  percent: number
  color: string
}

export function generateDonutImage(
  segments: DonutSegment[],
  centerText: string,
  centerSub: string,
  size: number = 320 // doble para retina
): string {
  const canvas = document.createElement("canvas")
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext("2d")!

  const cx = size / 2
  const cy = size / 2
  const outerRadius = size / 2 - 4
  const innerRadius = outerRadius * 0.65

  // Fondo gris
  ctx.beginPath()
  ctx.arc(cx, cy, outerRadius, 0, Math.PI * 2)
  ctx.arc(cx, cy, innerRadius, 0, Math.PI * 2, true)
  ctx.fillStyle = "#e5e7eb"
  ctx.fill()

  // Segmentos
  let startAngle = -Math.PI / 2 // arrancar arriba
  for (const seg of segments) {
    if (seg.percent <= 0) continue
    const sweep = (seg.percent / 100) * Math.PI * 2
    ctx.beginPath()
    ctx.arc(cx, cy, outerRadius, startAngle, startAngle + sweep)
    ctx.arc(cx, cy, innerRadius, startAngle + sweep, startAngle, true)
    ctx.closePath()
    ctx.fillStyle = seg.color
    ctx.fill()
    startAngle += sweep
  }

  // Texto central
  ctx.fillStyle = "#1f2d5a"
  ctx.font = `bold ${size * 0.14}px sans-serif`
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.fillText(centerText, cx, cy - size * 0.02)

  ctx.fillStyle = "#6b7280"
  ctx.font = `${size * 0.065}px sans-serif`
  ctx.fillText(centerSub, cx, cy + size * 0.09)

  return canvas.toDataURL("image/png")
}

export function generateLegendImage(
  items: { label: string; value: number; percent: number; color: string }[],
  width: number = 700,
  rowHeight: number = 44
): string {
  const scale = 2
  const canvas = document.createElement("canvas")
  canvas.width = width * scale
  canvas.height = items.length * rowHeight * scale
  const ctx = canvas.getContext("2d")!
  ctx.scale(scale, scale)

  const dotRadius = 5
  const dotX = 10
  const labelX = 28
  const valueX = width - 10

  for (let i = 0; i < items.length; i++) {
    const item = items[i]
    const cy = i * rowHeight + rowHeight / 2

    // Dot
    ctx.beginPath()
    ctx.arc(dotX, cy, dotRadius, 0, Math.PI * 2)
    ctx.fillStyle = item.color
    ctx.fill()

    // Label
    ctx.fillStyle = "#1f2d5a"
    ctx.font = "14px sans-serif"
    ctx.textAlign = "left"
    ctx.textBaseline = "middle"
    ctx.fillText(item.label, labelX, cy)

    // Valor
    ctx.textAlign = "right"
    ctx.fillText(`${item.value} / ${item.percent}%`, valueX, cy)
  }

  return canvas.toDataURL("image/png")
}

export function generateBadgeImage(
  text: string,
  width: number = 200,
  height: number = 28
): string {
  const scale = 2
  const canvas = document.createElement("canvas")
  canvas.width = width * scale
  canvas.height = height * scale
  const ctx = canvas.getContext("2d")!
  ctx.scale(scale, scale)

  const radius = height / 2

  // Fondo redondeado
  ctx.beginPath()
  ctx.moveTo(radius, 0)
  ctx.lineTo(width - radius, 0)
  ctx.arc(width - radius, radius, radius, -Math.PI / 2, Math.PI / 2)
  ctx.lineTo(radius, height)
  ctx.arc(radius, radius, radius, Math.PI / 2, -Math.PI / 2)
  ctx.closePath()
  ctx.fillStyle = "#E7E7E7"
  ctx.fill()

  // Texto centrado verticalmente
  ctx.fillStyle = "#374151"
  ctx.font = "14px sans-serif"
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.fillText(text, width / 2, height / 2)

  return canvas.toDataURL("image/png")
}

const ESTADO_COLORS: Record<string, { bg: string; text: string }> = {
  Vigente:   { bg: "#f0fdf4", text: "#15803d" },
  Proximo:   { bg: "#fefce8", text: "#ca8a04" },
  Vencido:   { bg: "#fef2f2", text: "#dc2626" },
  Pendiente: { bg: "#777ea0", text: "#ffffff" },
}

export function generateEstadoBadgeImage(
  estado: string,
  width: number = 100,
  height: number = 24
): string {
  const scale = 2
  const canvas = document.createElement("canvas")
  canvas.width = width * scale
  canvas.height = height * scale
  const ctx = canvas.getContext("2d")!
  ctx.scale(scale, scale)

  const colors = ESTADO_COLORS[estado] ?? { bg: "#E7E7E7", text: "#f9fafb" }
  const radius = 4
  const label: Record<string, string> = {
    Vigente: "Vigente",
    Proximo: "Próximo",
    Vencido: "Vencido",
    Pendiente: "Pendiente",
  }

  // Fondo redondeado
  ctx.beginPath()
  ctx.moveTo(radius, 0)
  ctx.lineTo(width - radius, 0)
  ctx.arc(width - radius, radius, radius, -Math.PI / 2, 0)
  ctx.lineTo(width, height - radius)
  ctx.arc(width - radius, height - radius, radius, 0, Math.PI / 2)
  ctx.lineTo(radius, height)
  ctx.arc(radius, height - radius, radius, Math.PI / 2, Math.PI)
  ctx.lineTo(0, radius)
  ctx.arc(radius, radius, radius, Math.PI, -Math.PI / 2)
  ctx.closePath()
  ctx.fillStyle = colors.bg
  ctx.fill()

  // Texto centrado
  ctx.fillStyle = colors.text
  ctx.font = "bold 11px sans-serif"
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.fillText(label[estado] ?? estado, width / 2, height / 2)

  return canvas.toDataURL("image/png")
}