import { TypeBreakdownRow } from "../TypeBreakdownRow/TypeBreakdownRow"

interface Row {
  label: string
  total: number
  vigente: number
  proximo: number
  vencido: number
  pendiente: number
}

interface Props {
  rows: Row[]
}

export const TypeBreakdownCard = ({ rows }: Props) => {

  return (
    <div className="bg-white rounded-[16px] border border-white px-6 py-5">

      <p className="text-sm font-semibold text-[#1f2d5a] mb-6">
        DESGLOSE POR TIPO
      </p>

      <div className="space-y-6">

        {rows.map(row => (
          <TypeBreakdownRow
            key={row.label}
            {...row}
          />
        ))}

      </div>

    </div>
  )
}