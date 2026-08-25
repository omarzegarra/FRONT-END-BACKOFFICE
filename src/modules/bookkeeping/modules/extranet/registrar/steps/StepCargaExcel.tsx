"use client"

import { ArrowLeftIcon } from "@heroicons/react/24/outline"
import { UploadBox } from "../components/UploadBox"
import { WizardStepper } from "../wizard/WizardStepper"
import { useState } from "react"

interface Props {
  step: number
  total: number
  archivo: File | null
  setArchivo: (file: File | null) => void
  onFinish: () => Promise<void>
  onBack: () => void
}

export const StepCargaExcel: React.FC<Props> = ({
  step,
  total,
  archivo,
  setArchivo,
  onFinish,
  onBack
}) => {

  const [loading, setLoading] = useState(false)

  const isValid = !!archivo

  const handleFinish = async () => {

    if (!archivo || loading) return

    try {

      setLoading(true)

      await onFinish()

    } finally {

      setLoading(false)

    }
  }

  return (

    <div className="p-6">

      <button
        onClick={onBack}
        className="flex items-center gap-2 mb-6"
      >
        <ArrowLeftIcon className="w-4" />
        Anterior
      </button>

      <div className="bg-white p-10 rounded-xl border">

        <h2 className="text-center mb-6 font-semibold">
          Carga masiva de instrucciones
        </h2>

        <WizardStepper current={step} total={total} />

        <UploadBox
          multiple={false}
          accept=".xlsx,.csv"
          files={archivo}
          onChange={(file) => {
            setArchivo(file)
          }}
          title="Subir archivo Excel"
        />

        <div className="flex justify-between mt-10">

          <button onClick={onBack}>
            Anterior
          </button>

          <button
            disabled={!isValid || loading}
            onClick={handleFinish}
            className="
              bg-[#0E1B4D] text-white px-6 py-2 rounded
              disabled:bg-gray-300
              disabled:cursor-not-allowed
            "
          >
            {loading ? "Finalizando..." : "Finalizar"}
          </button>

        </div>

      </div>

    </div>

  )
}