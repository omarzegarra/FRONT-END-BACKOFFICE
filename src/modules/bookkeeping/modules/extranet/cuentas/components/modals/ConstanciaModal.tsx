import React, { useState } from "react"
import { Movimiento } from "../../interfaces/movimiento.interface"
import { descargarConstancia } from "../../service/cuentas.service"
import { toast } from "react-toastify"

interface Props {
  movimiento: Movimiento
  onClose: () => void
}

const formatFecha = (fecha: string) => {
  const [year, month, day] = fecha.split("-")
  return `${day}/${month}/${year}`
}

const formatHora = (hora: string) => {
  const [hh, mm] = hora.split(":")

  let hour = parseInt(hh)
  const ampm = hour >= 12 ? "p.m." : "a.m."

  hour = hour % 12
  if (hour === 0) hour = 12

  const hourFormatted = hour.toString().padStart(2, "0")

  return `${hourFormatted}:${mm} ${ampm}`
}

const base64ToBlob = (base64: string, contentType: string) => {
  const byteCharacters = atob(base64)
  const byteNumbers = new Array(byteCharacters.length)

  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i)
  }

  const byteArray = new Uint8Array(byteNumbers)
  return new Blob([byteArray], { type: contentType })
}

const ConstanciaModal: React.FC<Props> = ({
  movimiento,
  onClose
}) => {

  const [loading, setLoading] = useState(false)

  const handleDescargar = async () => {
    try {
      setLoading(true)

      const res = await descargarConstancia(movimiento.idMovimiento)

      const blob = base64ToBlob(res.file, res.contentType)

      const url = window.URL.createObjectURL(blob)

      const a = document.createElement("a")
      a.href = url
      a.download = res.fileName
      a.click()

      window.URL.revokeObjectURL(url)

    } catch (error) {
      toast.error("Error descargando constancia")
    } finally {
      setLoading(false)
    }
  }

  const symbol = movimiento.moneda === "Soles" ? "S/" : "$"

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60]">

      <div className="bg-white rounded-3xl w-[640px] p-8">

        {/* Header */}

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-4xl font-semibold text-[#1f2c5c]">
            Constancia
          </h2>

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800"
          >
            ✕
          </button>

        </div>

        {/* CARD 1 */}

        <div className="bg-[#F4F6FA] rounded-2xl p-6 mb-5">

          <p className="text-sm text-gray-500 mb-1">
            Tipo de operación
          </p>

          <p className="text-lg text-[#1f2c5c] font-medium">
            {movimiento.descripcion}
          </p>

        </div>

        {/* CARD 2 */}

        <div className="bg-[#F4F6FA] rounded-2xl p-6">

          <div className="grid grid-cols-2 gap-y-5">

            <p className="text-gray-500">Monto</p>
            <p className="text-right text-[#1f2c5c] font-medium">
              {symbol} {movimiento.monto.toLocaleString("es-PE", {
                minimumFractionDigits: 2
              })}
            </p>

            <p className="text-gray-500">Fecha</p>
            <p className="text-right text-[#1f2c5c] font-medium">
              {formatFecha(movimiento.fecha)}
            </p>

            <p className="text-gray-500">Hora</p>
            <p className="text-right text-[#1f2c5c] font-medium">
              {formatHora(movimiento.hora)}
            </p>

            <p className="text-gray-500">Código de operación</p>
            <p className="text-right text-[#1f2c5c] font-medium">
              {movimiento.numeroMovimiento}
            </p>

          </div>

        </div>

        {/* BOTÓN */}

                <button
          onClick={handleDescargar}
          disabled={loading}
          className={`mt-6 w-full py-4 rounded-xl flex items-center justify-center gap-3 transition
            ${loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-[#2a67d0] hover:bg-[#2458b3] text-white"
            }`}
        >
          {loading ? "Descargando..." : "Descargar constancia"}
        </button>

      </div>

    </div>
  )
}

export default ConstanciaModal