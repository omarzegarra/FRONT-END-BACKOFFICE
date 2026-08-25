import { generateEstadoBadgeImage } from "./generateDonutImage"

export const EstadoBadgePdf = ({ estado }: { estado: string }) => {
  const src = generateEstadoBadgeImage(estado, 80, 24)
  return (
    <img
      src={src}
      width={80}
      height={24}
      style={{ display: "block", margin: "0 auto" }}
    />
  )
}