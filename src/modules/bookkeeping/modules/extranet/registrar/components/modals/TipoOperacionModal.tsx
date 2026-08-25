"use client"

import { useState } from "react"
import {
  ArrowPathIcon,
  GlobeAltIcon,
  PencilSquareIcon,
  UsersIcon,
  XMarkIcon
} from "@heroicons/react/24/outline"

export type TipoOperacion =
  | "EXTERIOR"
  | "ENTRE_CUENTAS"
  | "EMISION_CHEQUE"
  | "TERCEROS"

interface Props {
  onClose: () => void
  onBack?: () => void
  onSelect: (tipo: TipoOperacion) => void
}

interface TipoOperacionOption {
  title: string
  icon: typeof GlobeAltIcon
  tipo: TipoOperacion
}

export const TipoOperacionModal: React.FC<Props> = ({
  onClose,
  onBack,
  onSelect
}) => {
  const [selectedTipo, setSelectedTipo] = useState<TipoOperacion | null>(null)

  const options: TipoOperacionOption[] = [
    {
      title: "A terceros",
      icon: UsersIcon,
      tipo: "TERCEROS"
    },
    {
      title: "A exterior",
      icon: GlobeAltIcon,
      tipo: "EXTERIOR"
    },
    {
      title: "Entre cuentas",
      icon: ArrowPathIcon,
      tipo: "ENTRE_CUENTAS"
    },
    {
      title: "Emisión de cheque",
      icon: PencilSquareIcon,
      tipo: "EMISION_CHEQUE"
    }
  ]

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl w-[420px] p-6 relative">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-xl font-bold text-[#1E2A5A]">
              Tipo de operación
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Seleccione el tipo de pago a registrar
            </p>
          </div>

          <button
            onClick={onClose}
            className="border rounded-full p-1 hover:bg-gray-100"
          >
            <XMarkIcon className="w-5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {options.map((opt) => {
            const Icon = opt.icon

            return (
              <button
                key={opt.tipo}
                type="button"
                onClick={() => setSelectedTipo(opt.tipo)}
                className={`border rounded-xl min-h-[118px] px-3 py-4 flex flex-col items-center justify-center gap-3 text-[#1E2A5A] transition ${
                  selectedTipo === opt.tipo
                    ? "bg-blue-100 border-blue-500"
                    : "border-blue-200 hover:bg-blue-50 hover:border-blue-500"
                }`}
              >
                <span className={`border rounded-lg p-3 ${
                  selectedTipo === opt.tipo
                    ? "bg-blue-50 border-blue-200"
                    : "bg-blue-50 border-blue-100"
                }`}>
                  <Icon className="w-6 text-blue-600" />
                </span>
                <span className="text-sm font-semibold text-center leading-tight">
                  {opt.title}
                </span>
              </button>
            )
          })}
        </div>

        <div className="flex justify-between gap-3 mt-6">
          <button
            type="button"
            onClick={onBack ?? onClose}
            className="border border-blue-600 text-blue-700 h-[38px] px-5 rounded-lg hover:bg-blue-50 transition"
          >
            Regresar
          </button>

          <button
            type="button"
            onClick={() => selectedTipo && onSelect(selectedTipo)}
            disabled={!selectedTipo}
            className="bg-blue-600 text-white h-[38px] px-5 rounded-lg hover:bg-blue-700 transition disabled:bg-gray-300 disabled:text-white disabled:cursor-not-allowed"
          >
            Continuar
          </button>
        </div>
      </div>
    </div>
  )
}
