import { ComponentType } from "react"
import { SvgIconProps } from "@mui/material"

interface Props {
  title: string
  codeStatus?: string
  colorStyles: Record<string, string>
  icon: ComponentType<SvgIconProps>
  width?: number | string
}

export const LabelStatusIcon = ({
  title,
  codeStatus,
  width = 150,
  colorStyles,
  icon: Icon
}: Props) => {

  const color = codeStatus ? colorStyles[codeStatus] : undefined

  return (
    <div
      className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-[10px] border-2 bg-white font-medium text-sm"
      style={{
        width,
        color,
        borderColor: color,
      }}
    >
      <Icon sx={{ fontSize: 18, color }} />
      <span>{title}</span>
    </div>
  )
}
