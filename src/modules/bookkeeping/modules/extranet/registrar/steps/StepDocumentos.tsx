"use client"

import { ArrowLeftIcon } from "@heroicons/react/24/outline"

export const StepDocumentos = ({ onBack, onFinish }: any) => {

  return (

    <div className="p-6">

      {/* BOTON ANTERIOR SUPERIOR */}

      <button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-600 mb-6"
      >
        <ArrowLeftIcon className="w-4" />
        Anterior
      </button>


      {/* CARD */}

      <div className="bg-white border border-gray-200 rounded-xl p-10">

        {/* TITULO */}

        <h2 className="text-lg font-semibold text-center mb-6">
          Documentos
        </h2>


        {/* STEPPER */}

        <div className="flex justify-center mb-10 gap-4">

          <div className="w-16 h-1 bg-[#0E1B4D] rounded"></div>
          <div className="w-16 h-1 bg-[#0E1B4D] rounded"></div>
          <div className="w-16 h-1 bg-[#0E1B4D] rounded"></div>

        </div>


        {/* UPLOAD */}

        <div className="max-w-[700px] mx-auto border-2 border-dashed border-gray-300 rounded-lg p-10 text-center">

          <p className="text-gray-500">
            Arrastra o sube tus archivos
          </p>

          <p className="text-sm text-gray-400 mt-1">
            Aceptamos .gif, .jpg, .png
          </p>

          <input
            type="file"
            className="mt-4"
          />

        </div>


        {/* BOTON FAVORITOS */}

        <div className="flex justify-center mt-6">

          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg">

            ❤ Agregar a favoritos

          </button>

        </div>


        {/* BOTONES */}

        <div className="flex justify-between mt-12 max-w-[900px] mx-auto">

          <button
            onClick={onBack}
            className="border border-blue-600 text-blue-600 px-6 py-2 rounded-lg"
          >
            Anterior
          </button>

          <button
            onClick={onFinish}
            className="bg-[#0E1B4D] text-white px-8 py-2 rounded-lg"
          >
            Finalizar
          </button>

        </div>

      </div>

    </div>

  )
}