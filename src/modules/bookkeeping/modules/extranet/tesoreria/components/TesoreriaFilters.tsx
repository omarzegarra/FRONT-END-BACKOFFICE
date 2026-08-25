import Select, {
  components,
  OptionProps,
  SingleValueProps
} from "react-select"
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline"
import { getBankLogo } from "modules/bookkeeping/modules/provisiones/const/bankLogoMap"

interface Props {
  filters: any
  onBuscar: () => void
  onLimpiar: () => void
  showBulkActions: boolean
  onAprobar: () => void
  onRechazar: () => void
  onNuevoRegistro: () => void
  onNuevoMasivo: () => void
}

const CustomOption = (props: OptionProps<any, false>) => {
  const { data, isSelected } = props

  return (
    <components.Option {...props}>
      <div className="flex justify-between items-center px-2 py-2">

        {/* IZQUIERDA */}
        <div className="flex items-center gap-3">
          <img
            src={getBankLogo(data.codigoBanco)}
            className={`w-6 h-6 object-contain ${isSelected ? "brightness-0 invert" : ""}`}
          />

          <span className={`text-sm ${isSelected ? "text-white" : "text-gray-800"}`}>
            {data.numero}
          </span>
        </div>

        {/* MONEDA */}
        <span
          className={`text-xs font-semibold ${
            isSelected ? "text-white" : "text-gray-500"
          }`}
        >
          {data.monedaLabel}
        </span>

      </div>
    </components.Option>
  )
}


const CustomSingleValue = (props: SingleValueProps<any, false>) => {
  const { data } = props

  return (
    <components.SingleValue {...props}>
      <div className="flex items-center gap-2 justify-between w-full">

        {/* IZQUIERDA */}
        <div className="flex items-center gap-2">
          <img
            src={getBankLogo(data.codigoBanco)}
            className="w-5 h-5 object-contain"
          />
          <span className="text-sm">{data.numero}</span>
        </div>

        {/* DERECHA */}
        <span className="text-xs text-gray-500 font-semibold">
          {data.monedaLabel}
        </span>

      </div>
    </components.SingleValue>
  )
}

export const TesoreriaFilters: React.FC<Props> = ({
  filters,
  onBuscar,
  onLimpiar,
  showBulkActions,
  onAprobar,
  onRechazar,
  onNuevoRegistro,
  onNuevoMasivo
}) => {

  const {
    patrimonios,
    patrimonioSelected,
    handleSelectPatrimonio,
    cuentas,
    cuentaSelected,
    setCuentaSelected,
    loadingCuentas
  } = filters

  return (

    <div className="flex flex-col gap-4 w-full">

      {/* FILTROS */}
      <div className="flex items-end gap-3 w-full flex-wrap">

        {/* PATRIMONIO */}
        <div className="flex flex-col text-xs text-gray-500 w-[300px]">
          <span className="mb-1">Buscar patrimonio</span>

          <Select
            options={patrimonios}
            value={patrimonioSelected}
            onChange={handleSelectPatrimonio}
            placeholder="Seleccione patrimonio"
            isClearable
          />
        </div>

        {/* CUENTA */}
        <div className="flex flex-col text-xs text-gray-500 w-[420px]">
          <span className="mb-1">Buscar por cuenta</span>

          <Select
            options={cuentas}
            value={cuentaSelected}
            onChange={setCuentaSelected}
            placeholder="Seleccione cuenta"
            isClearable
            isDisabled={!patrimonioSelected}
            isLoading={loadingCuentas}
            components={{
              Option: CustomOption,
              SingleValue: CustomSingleValue
            }}
          />
        </div>

        {/* FECHA DESDE */}
        <div className="flex flex-col text-xs text-gray-500 w-[180px]">
          <span className="mb-1">Fecha desde</span>

          <input
            type="date"
            value={filters.fechaInicio || ""}
            onChange={(e)=>filters.setFechaInicio(e.target.value)}
            className="border rounded-lg h-[40px] px-3 text-sm"
          />
        </div>

        {/* FECHA HASTA */}
        <div className="flex flex-col text-xs text-gray-500 w-[180px]">
          <span className="mb-1">Fecha hasta</span>

          <input
            type="date"
            value={filters.fechaFin || ""}
            onChange={(e)=>filters.setFechaFin(e.target.value)}
            className="border rounded-lg h-[40px] px-3 text-sm"
          />
        </div>

        {/* BOTONES BÁSICOS */}
        <button
          onClick={onBuscar}
          className="flex items-center gap-2 border h-[40px] px-6 rounded-lg hover:bg-[#0E1B4D] hover:text-white"
        >
          <MagnifyingGlassIcon className="w-4"/>
          Buscar
        </button>

        <button
          onClick={onLimpiar}
          className="border h-[40px] px-6 rounded-lg hover:bg-[#0E1B4D] hover:text-white"
        >
          Limpiar
        </button>

      </div>

      {/* ACCIONES */}
      <div className="flex justify-between items-center">

        {/* IZQUIERDA */}
        <div className="flex gap-2">

          {showBulkActions && (
            <>
              <button
                onClick={onAprobar}
                className="border border-green-600 text-green-600 px-4 py-2 rounded-lg text-sm hover:bg-green-600 hover:text-white transition"
              >
                Aprobar
              </button>

              <button
                onClick={onRechazar}
                className="border border-red-600 text-red-600 px-4 py-2 rounded-lg text-sm hover:bg-red-600 hover:text-white transition"
              >
                Rechazar
              </button>
            </>
          )}

        </div>

        {/* DERECHA */}
        <div className="flex gap-2">

          <button
            onClick={onNuevoRegistro}
            className="border h-[40px] px-6 rounded-lg hover:bg-[#0E1B4D] hover:text-white transition"
          >
            Registro individual
          </button>

          <button
            onClick={onNuevoMasivo}
            className="border h-[40px] px-6 rounded-lg hover:bg-[#0E1B4D] hover:text-white transition"
          >
            Registro masivo
          </button>

        </div>

      </div>
    </div>
  )
}
