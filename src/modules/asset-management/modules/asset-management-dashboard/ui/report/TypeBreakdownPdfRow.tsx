import { generateBadgeImage } from "./generateDonutImage"

interface BreakdownItem {
  label: string
  total: number
  vigente: number
  proximo: number
  vencido: number
  pendiente: number
}

export const TypeBreakdownPdfRow = ({
  label,
  total,
  vigente,
  proximo,
  vencido,
  pendiente
}: BreakdownItem) => {

  const pct = (v: number) => (v / total) * 100
  const badgeWidth = label.length * 10 + 24
    const badgeSrc = generateBadgeImage(label, badgeWidth, 28)

  return (
    <div className="space-y-2">

      <div style={{
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  marginBottom: 8,
}}>
  <img
  src={badgeSrc}
  height={28}
  width={badgeWidth}
  style={{ display: "inline-block" }}
/>
  <span style={{
    fontSize: 14,
    color: "#6b7280",
  }}>
    {total} total
  </span>
</div>

      <div className="w-full h-[10px] bg-gray-200 rounded-full overflow-hidden flex">

        <div
          className="bg-[#12ac59]"
          style={{ width: `${pct(vigente)}%` }}
        />

        <div
          className="bg-[#ffcd19]"
          style={{ width: `${pct(proximo)}%` }}
        />

        <div
          className="bg-[#ec0000]"
          style={{ width: `${pct(vencido)}%` }}
        />

        <div
          className="bg-[#828181]"
          style={{ width: `${pct(pendiente)}%` }}
        />

      </div>

      <div className="flex gap-4 text-sm">

        <span className="text-[#12ac59]">
          {vigente} vig.
        </span>

        <span className="text-[#ffcd19]">
          {proximo} próx.
        </span>

        <span className="text-[#ec0000]">
          {vencido} venc.
        </span>

        <span className="text-[#828181]">
          {pendiente} pendiente
        </span>

      </div>

    </div>
  )
}