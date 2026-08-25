"use client"

import { ArrowLeftIcon } from "@heroicons/react/24/outline"
import { useState } from "react"
import { UploadBox } from "../components/UploadBox"
import { WizardStepper } from "../wizard/WizardStepper"

interface Props {
  step: number
  total: number
  data: any
  onChange: (data: any) => void
  onBack: () => void
  onFinish: () => Promise<void> | void
}

export const StepChequeDocumentacion: React.FC<Props> = ({
  step,
  total,
  data,
  onChange,
  onBack,
  onFinish
}) => {
  const [loading, setLoading] = useState(false)

  const form = {
    fechaEmision: "",
    fechaCobro: "",
    cartaInstruccion: null,
    chequeInstruccion: null,
    ...data
  }

  const setField = (field: string, value: any) => {
    onChange({
      ...form,
      [field]: value
    })
  }

  const isValid = Boolean(
    form.fechaEmision &&
    form.fechaCobro &&
    form.cartaInstruccion &&
    form.chequeInstruccion
  )

  const handleFinish = async () => {
    if (!isValid || loading) return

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
        className="flex items-center gap-2 text-gray-600 mb-6"
      >
        <ArrowLeftIcon className="w-4" />
        Anterior
      </button>

      <div className="bg-white border border-gray-200 rounded-xl p-10">
        <h2 className="text-lg font-semibold text-center mb-6">
          Documentacion
        </h2>

        <WizardStepper current={step} total={total} />

        <div className="max-w-[1320px] mx-auto space-y-9">
          <div className="grid grid-cols-2 gap-6 max-w-[620px]">
            <div className="flex flex-col text-sm text-gray-600">
              <span className="mb-1">Fecha de emision</span>
              <input
                type="date"
                value={form.fechaEmision}
                onChange={(e) => setField("fechaEmision", e.target.value)}
                className="border rounded-lg h-[42px] px-3"
              />
            </div>

            <div className="flex flex-col text-sm text-gray-600">
              <span className="mb-1">Fecha de cobro</span>
              <input
                type="date"
                value={form.fechaCobro}
                onChange={(e) => setField("fechaCobro", e.target.value)}
                className="border rounded-lg h-[42px] px-3"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-7 items-start">
            <UploadBox
              multiple={false}
              accept=".pdf,.jpg,.jpeg,.png"
              files={form.cartaInstruccion}
              onChange={(file) => setField("cartaInstruccion", file)}
              title="Adjunte la carta de instruccion"
              fullWidth
            />

            <UploadBox
              multiple={false}
              accept=".pdf,.jpg,.jpeg,.png"
              files={form.chequeInstruccion}
              onChange={(file) => setField("chequeInstruccion", file)}
              title="Adjunte cheque de la instruccion"
              fullWidth
            />
          </div>
        </div>

        <div className="flex justify-between mt-12 max-w-[1100px] mx-auto">
          <button
            onClick={onBack}
            className="border border-blue-600 text-blue-600 px-6 py-2 rounded-lg"
          >
            Anterior
          </button>

          <button
            onClick={handleFinish}
            disabled={!isValid || loading}
            className={`px-8 py-2 rounded-lg transition-all ${
              isValid && !loading
                ? "bg-blue-600 text-white hover:bg-blue-700"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            {loading ? "Finalizando..." : "Finalizar"}
          </button>
        </div>
      </div>
    </div>
  )
}
