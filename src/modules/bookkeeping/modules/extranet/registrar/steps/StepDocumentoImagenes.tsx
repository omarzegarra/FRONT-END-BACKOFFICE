"use client"

import { ArrowLeftIcon } from "@heroicons/react/24/outline"
import { UploadBox } from "../components/UploadBox"
import { WizardStepper } from "../wizard/WizardStepper"
import { useState } from "react"

export const StepDocumentoImagenes = ({
  step,
  total,
  form,
  setForm,
  onBack,
  onFinish
}: any) => {

  const [loading, setLoading] = useState(false)

  const handleFinish = async () => {

    if (loading) return

    try {

      setLoading(true)

      await onFinish()

    } finally {

      setLoading(false)

    }
  }

  return (
    <div className="p-6">

      <button onClick={onBack} className="flex items-center gap-2 mb-6">
        <ArrowLeftIcon className="w-4" /> Anterior
      </button>

      <div className="bg-white p-10 rounded-xl border">

        <h2 className="text-center mb-6 font-semibold">
          Imágenes adicionales
        </h2>
        <WizardStepper current={step} total={total} />
        <UploadBox
          multiple={true}
          accept="image/*"
          files={form.imagenes}
          onChange={(files) => {
            setForm((prev: any) => ({
              ...prev,
              imagenes: files
            }))
          }}
          title="Subir imágenes"
        />

        <div className="flex justify-between mt-10">
          <button onClick={onBack}>Anterior</button>

          <button
            onClick={handleFinish}
            disabled={loading}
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