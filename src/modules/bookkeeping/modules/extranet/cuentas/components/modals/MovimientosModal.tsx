import React from "react";
import { useMovimientosModal } from "../../hooks/useMovimientosModal";
import { EyeIcon } from "@heroicons/react/24/outline";
import { Movimiento } from "../../interfaces/movimiento.interface";
import ConstanciaModal from "./ConstanciaModal";

interface Props {
  cuenta: string
  banco: string
  codigoCuenta: number
  codEmp: string
  onClose: () => void
}

/* helpers */

const getSymbol = (moneda: string) => {
  if (moneda === "Soles") return "S/"
  if (moneda === "Dolares") return "$"
  if (moneda === "Dólares") return "$"
  return ""
}

const formatMoney = (value: number) => {
  return Math.abs(value).toLocaleString("es-PE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })
}

const formatFecha = (fecha: string, hora: string) => {

  const [year, month, day] = fecha.split("-")
  const [hh, mm] = hora.split(":")

  let hour = parseInt(hh)
  const ampm = hour >= 12 ? "p.m." : "a.m."

  hour = hour % 12
  if (hour === 0) hour = 12

  const hourFormatted = hour.toString().padStart(2, "0")

  return `${day}/${month}/${year}, ${hourFormatted}:${mm} ${ampm}`
}

const MovimientosModal: React.FC<Props> = ({
  cuenta,
  banco,
  codEmp,
  codigoCuenta,
  onClose
}) => {

  const {
    fechaInicio,
    fechaFin,
    setFechaInicio,
    setFechaFin,
    movimientos,
    loading,
    exportando,
    buscado,
    buscarMovimientos,
    exportarMovimientos
  } = useMovimientosModal(codEmp, codigoCuenta);

  const [movimientoSeleccionado, setMovimientoSeleccionado] =
    React.useState<Movimiento | null>(null)


  return (
    <>
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">

      <div className="bg-white rounded-2xl w-[650px] max-h-[80vh] p-6 flex flex-col">

        {/* Header */}

        <div className="flex justify-between items-start mb-4">

          <div>
            <h2 className="text-xl font-semibold">
              Movimientos - {banco}
            </h2>
            <p className="text-sm text-gray-500">
              {cuenta}
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800"
          >
            ✕
          </button>

        </div>

        {/* Filtros */}

        <div className="flex gap-3 mb-4">

          <input
            type="date"
            value={fechaInicio}
            onChange={(e) => setFechaInicio(e.target.value)}
            className="border rounded-lg px-3 py-2 w-full"
          />

          <input
            type="date"
            value={fechaFin}
            onChange={(e) => setFechaFin(e.target.value)}
            className="border rounded-lg px-3 py-2 w-full"
          />

          <button
            onClick={buscarMovimientos}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Buscar
          </button>

        </div>

        {/* LISTADO */}

        <div className="flex-1 overflow-y-auto border rounded-lg">

          {!buscado && (
            <div className="text-center text-gray-400 py-10">
              Seleccione un rango de fechas y presione buscar
            </div>
          )}

          {loading && (
            <div className="text-center py-10 text-blue-600 font-medium">
              Cargando movimientos...
            </div>
          )}

          {buscado && !loading && movimientos.length === 0 && (
            <div className="text-center text-gray-400 py-10">
              No hay movimientos en el rango seleccionado
            </div>
          )}

          {!loading && movimientos.map((mov) => {

            const symbol = getSymbol(mov.moneda)

            const sign =
              mov.tipoMovimiento === "DEBITO"
                ? "-"
                : "+"

            const color =
              mov.tipoMovimiento === "DEBITO"
                ? "text-red-500"
                : "text-green-600"

            return (
                  <div
                    key={mov.idMovimiento}
                    className="grid grid-cols-[1fr_140px_40px] items-center p-3 border-b hover:bg-gray-50"
                  >

                    {/* izquierda */}
                    <div>
                      <p className="text-sm font-medium">
                        {mov.descripcion}
                      </p>

                      <p className="text-xs text-gray-500 whitespace-nowrap">
                        {formatFecha(mov.fecha, mov.hora)}
                      </p>
                    </div>

                    {/* monto */}
                    <div className="text-right">

                      <p className={`text-sm font-semibold  ${color}`}>
                        {sign} {symbol} {formatMoney(mov.monto)}
                      </p>

                    </div>

                    {/* icono */}
                    <div className="flex justify-end">
                      <button 
                        onClick={() => {
                          console.log("CLICK MOVIMIENTO", mov)
                          setMovimientoSeleccionado(mov)}
                        }
                        className="border border-blue-500 text-blue-500 rounded-md p-1 hover:bg-blue-50">
                        <EyeIcon className="w-4 h-4"/>
                      </button>
                    </div>

                  </div>
            )
          })}

        </div>

        {/* EXPORTAR */}

        <button
          onClick={exportarMovimientos}
          disabled={exportando || !fechaInicio || !fechaFin}
          className="mt-4 bg-blue-600 text-white py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          <EyeIcon className="w-5 h-5"/>
          {exportando ? "Exportando..." : "Exportar"}
        </button>

      </div>
    </div>
     {/* MODAL CONSTANCIA */}

      {movimientoSeleccionado && (
        <ConstanciaModal
          movimiento={movimientoSeleccionado}
          onClose={() => setMovimientoSeleccionado(null)}
        />
      )}
    </> 
  );
};

export default MovimientosModal;
