"use client"

import { ArrowLeftIcon } from "@heroicons/react/24/outline"
import { UploadBox } from "../components/UploadBox"
import { WizardStepper } from "../wizard/WizardStepper"

export const StepDocumentoCarta = ({
  step,
  total,
  form,
  setForm,
  onNext,
  onBack
}: any) => {

  const isValid = !!form.cartaAdjunta

  return (
    <div className="p-6">

      <button onClick={onBack} className="flex items-center gap-2 mb-6">
        <ArrowLeftIcon className="w-4"/> Anterior
      </button>

      <div className="bg-white p-10 rounded-xl border">

        <h2 className="text-center mb-6 font-semibold">
          Carta adjunta (PDF)
        </h2>
        <WizardStepper current={step} total={total} />
        <UploadBox
          multiple={false}
          accept=".pdf"
          files={form.cartaAdjunta}
          onChange={(file)=>{
            setForm((prev:any)=>({
              ...prev,
              cartaAdjunta: file
            }))
          }}
          title="Subir carta en PDF"
        />

        <div className="flex justify-between mt-10">
          <button onClick={onBack}>Anterior</button>

          <button
            disabled={!isValid}
            onClick={onNext}
            className="bg-[#0E1B4D] text-white px-6 py-2 rounded"
          >
            Continuar
          </button>
        </div>

      </div>
    </div>
  )
}