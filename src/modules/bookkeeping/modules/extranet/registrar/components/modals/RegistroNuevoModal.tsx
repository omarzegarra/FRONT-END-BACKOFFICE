"use client"

import {
  DocumentTextIcon,
  LightBulbIcon,
  BuildingOfficeIcon,
  CurrencyDollarIcon,
  XMarkIcon
} from "@heroicons/react/24/outline"

export type TipoRegistro = 
  | "INSTRUCCION"
  | "SERVICIO"
  | "INSTITUCION"
  | "COMISION"

interface Props {
  onClose: () => void
  onSelect: (tipo: TipoRegistro) => void
}

export const RegistroNuevoModal: React.FC<Props> = ({ 
  onClose,
  onSelect
}) => {

  const options = [
    {
      title: "Instrucciones",
      description:
        "Transferencia a cuentas específicas con instrucciones detalladas",
      icon: DocumentTextIcon,
      tipo: "INSTRUCCION"
    },
    {
      title: "Servicios",
      description:
        "Transferencia a cuentas específicas con instrucciones detalladas",
      icon: LightBulbIcon,
      tipo: "SERVICIO"
    },
    {
      title: "Instituciones",
      description:
        "Pago a entidades financieras y organismos gubernamentales",
      icon: BuildingOfficeIcon,
      tipo: "INSTITUCION"
    },
    {
      title: "Comisiones",
      description: "Registro de comisiones",
      icon: CurrencyDollarIcon,
      tipo: "COMISION"
    }
  ]

  return (

    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      <div className="bg-white rounded-xl w-[640px] p-8 relative">

        {/* HEADER */}

        <div className="flex justify-between items-start mb-6">

          <div>

            <h2 className="text-2xl font-bold text-[#1E2A5A]">
              Registro Nuevo
            </h2>

            <p className="text-blue-700 mt-2">
              Seleccione el tipo de pago a registrar
            </p>

          </div>

          <button
            onClick={onClose}
            className="border rounded-full p-1 hover:bg-gray-100"
          >
            <XMarkIcon className="w-5"/>
          </button>

        </div>


        {/* OPTIONS */}

        <div className="flex flex-col gap-4">

          {options.map((opt, index) => {

            const Icon = opt.icon

            return (

              <div
                key={index}
                onClick={()=> onSelect(opt.tipo as TipoRegistro)}
                className="border border-blue-500 rounded-xl p-4 flex items-center gap-4 cursor-pointer
                hover:bg-blue-100 hover:border-blue-600 transition"
              >

                <div className="bg-blue-100 p-3 rounded-lg">

                  <Icon className="w-6 text-blue-600"/>

                </div>

                <div>

                  <p className="font-semibold text-[#1E2A5A]">
                    {opt.title}
                  </p>

                  <p className="text-sm text-gray-500">
                    {opt.description}
                  </p>

                </div>

              </div>

            )

          })}

        </div>

      </div>

    </div>

  )
}