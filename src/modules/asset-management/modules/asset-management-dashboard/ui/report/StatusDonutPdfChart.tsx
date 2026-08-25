import { generateDonutImage, generateLegendImage } from "./generateDonutImage"

interface StatusItem {
  label: string
  value: number
  percent: number
  color: string
}

interface Props {
  title: string
  centerPercent: number
  centerLabel: string
  data: StatusItem[]
}

export const StatusDonutPdfChart = ({
  title,
  centerPercent,
  centerLabel,
  data
}: Props) => {

  const donutSrc = generateDonutImage(
    data.map(d => ({ percent: d.percent, color: d.color })),
    `${centerPercent}%`,
    centerLabel,
    320
  )

  const legendSrc = generateLegendImage(data, 350)

  return (
    <div style={{
      background: "#fff",
      borderRadius: 16,
      padding: 20,
    }}>

      <p style={{
        fontSize: 14,
        fontWeight: 600,
        color: "#1f2d5a",
        marginBottom: 20,
        marginTop: 0,
      }}>
        {title}
      </p>

      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <img
          src={donutSrc}
          width={160}
          height={160}
          style={{ display: "block", margin: "0 auto" }}
        />
      </div>

      {/* Leyenda como imagen */}
      <img
            src={legendSrc}
            style={{ display: "block", width: "100%" }}
       />

    </div>
  )
}