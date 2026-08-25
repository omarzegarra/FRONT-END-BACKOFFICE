"use client"

import Select, { components } from "react-select"
import { ArrowLeftIcon, TrashIcon } from "@heroicons/react/24/outline"
import { getBankLogo } from "modules/bookkeeping/modules/provisiones/const/bankLogoMap"
import { useStepCuentaCargo } from "../hooks/useStepCuentaCargo"
import { useEffect, useState } from "react"
import { WizardStepper } from "../wizard/WizardStepper"
import { TipoRegistro } from "../types/registro-type"
import { toast } from "react-toastify"

interface Props {
  tipo: TipoRegistro
  step: number
  total: number
  data: any
  onChange: (data: any) => void
  onNext: () => void
  onBack: () => void
}

const CustomOption = (props: any) => {
  const { data } = props

  return (
    <components.Option {...props}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={getBankLogo(data.codigoBanco)}
            className="w-6 h-6 object-contain"
          />
          <span className="text-sm">{data.numero}</span>
        </div>

        <span className="text-xs text-gray-500 font-medium">
          {data.moneda}
        </span>
      </div>
    </components.Option>
  )
}

const CustomSingleValue = (props: any) => {
  const { data } = props

  return (
    <components.SingleValue {...props}>
      <div className="flex items-center justify-between w-full pr-2">
        <div className="flex items-center gap-2">
          <img
            src={getBankLogo(data.codigoBanco)}
            className="w-5 h-5 object-contain"
          />
          <span className="text-sm">{data.numero}</span>
        </div>

        <span className="text-xs text-gray-500">
          {data.moneda}
        </span>
      </div>
    </components.SingleValue>
  )
}

const formatMonto = (value: string) => {
  const limpio = value.replace(/[^\d.]/g, '')
  const partes = limpio.split('.')

  const entero = partes[0]
  const decimal = partes[1]

  const enteroFormateado = Number(entero || 0).toLocaleString('es-PE')

  if (decimal !== undefined) {
    return `${enteroFormateado}.${decimal.slice(0, 2)}`
  }

  return enteroFormateado
}

const parseMonto = (value: string) =>
  Number(value.replace(/,/g, '')) || 0

const bancosExteriorValidos = [2, 11, 41]

const normalizeMoneda = (moneda: any) => {
  const value = String(moneda ?? "")
    .trim()
    .toUpperCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")

  if (["USD", "US$", "$", "DOLARES", "DOLAR", "DOLARES AMERICANOS", "2"].includes(value)) {
    return "USD"
  }

  if (["SOL", "S/", "SOLES", "PEN", "1"].includes(value)) {
    return "SOL"
  }

  return value
}

const isCuentaExteriorValida = (cuenta: any) =>
  bancosExteriorValidos.includes(Number(cuenta?.codigoBanco)) &&
  normalizeMoneda(cuenta?.moneda ?? cuenta?.monedaId) === "USD"

export const StepCuentaCargo: React.FC<Props> = ({
  tipo,
  step,
  total,
  data,
  onChange,
  onNext,
  onBack
}) => {

  const {
    patrimonios,
    patrimonioSelected,
    handleSelectPatrimonio,
    cuentas,
    cuentaSelected,
    setCuentaSelected,
    monto,
    setMonto,
    loadingCuentas,
    loadPatrimonios,
    categorias,
    entidades,
    loadCategorias,
    loadEntidades,
    loadingCategorias,
    loadingEntidades
  } = useStepCuentaCargo()

  const [servicios, setServicios] = useState<any[]>(data?.servicios || [])
  const isExterior = tipo === "EXTERIOR"

  // CAMPOS DINÁMICOS
  const [categoria, setCategoria] = useState<any>(data?.categoria || null)
  const [entidad, setEntidad] = useState<any>(data?.entidad || null)
  const [suministro, setSuministro] = useState(data?.suministro || "")
  const [tipoPago, setTipoPago] = useState<any>(data?.tipoPago || null)

  useEffect(() => {
    loadPatrimonios()

    if (tipo === "SERVICIO") {
      loadCategorias()
    }

    if (tipo === "INSTITUCION") {
      loadEntidades(2)
    }


  }, [])

  useEffect(() => {
    if (!categoria) {
      setEntidad(null)
      return
    }
    if (categoria && tipo === "SERVICIO") {
      loadEntidades(1, categoria.value)
    }
  }, [categoria])

  const montoNumber = parseMonto(monto)

  const cuentasOptions =
    isExterior
      ? cuentas.filter(isCuentaExteriorValida)
      : cuentas

  useEffect(() => {
    if (isExterior && cuentaSelected && !isCuentaExteriorValida(cuentaSelected)) {
      setCuentaSelected(null)
    }
  }, [isExterior, cuentaSelected])

  const handleSelectPatrimonioStep = async (option: any) => {
    const cuentasCargadas = await handleSelectPatrimonio(option)

    if (
      isExterior &&
      option &&
      !cuentasCargadas.some(isCuentaExteriorValida)
    ) {
      toast.warning("El patrimonio seleccionado no tiene cuentas USD validas para instrucciones al exterior")
    }
  }

  const agregarServicio = () => {
    if (!categoria || !entidad || !suministro || montoNumber <= 0) return

    const nuevo = {
      categoria: categoria.label,
      entidad: entidad.label,
      ruc: entidad.ruc,
      tipoDocumento: entidad.tipoDocumento,
      suministro,
      importe: montoNumber
    }

    setServicios(prev => [...prev, nuevo])

    setEntidad(null)
    setSuministro("")
    setMonto("")
  }

  const eliminarServicio = (index: number) => {
    const updated = servicios.filter((_, i) => i !== index)
    setServicios(updated)
  }

  // VALIDACIONES
  const baseValid =
    patrimonioSelected &&
    cuentaSelected &&
    (tipo === "SERVICIO" || isExterior ? true : montoNumber > 0)

  const servicioValid = servicios.length > 0

  const institucionValid =
    tipoPago

  const isValid =
    tipo === "SERVICIO"
      ? baseValid && servicioValid
      : tipo === "INSTITUCION"
        ? baseValid && institucionValid
        : baseValid

  const handleNext = () => {
    if (!isValid) return

    if (isExterior && !isCuentaExteriorValida(cuentaSelected)) {
      toast.warning("Seleccione una cuenta USD de BCP, BBVA o Scotiabank para registrar una instruccion al exterior")
      return
    }

    onChange({ patrimonio: patrimonioSelected, cuenta: cuentaSelected, monto: tipo === "SERVICIO" ? totalServicios : montoNumber, categoria, entidad, suministro, tipoPago, servicios })

    onNext()
  }

  // TITULO DINÁMICO
  const title =
    tipo === "EXTERIOR"
      ? "Datos de la cuenta de origen"
      : tipo === "EMISION_CHEQUE"
      ? "Detalles cuenta cargo"
      : tipo === "INSTRUCCION"
      ? "Detalles cuenta cargo"
      : "Detalle del pago a gestionar"

  const totalServicios = servicios.reduce((acc, s) => acc + s.importe, 0)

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
          {title}
        </h2>

        <WizardStepper current={step} total={total} />

        <div className="grid grid-cols-2 gap-6 max-w-[900px] mx-auto">

          {/* PATRIMONIO */}
          <div className="flex flex-col text-sm text-gray-600">
            <span className="mb-1">Seleccione patrimonio</span>

            <Select
              options={patrimonios}
              value={patrimonioSelected}
              onChange={handleSelectPatrimonioStep}
              isDisabled={tipo === "SERVICIO" && servicios.length > 0}
              isClearable
            />
          </div>

          {/* CUENTA */}
          <div className="flex flex-col text-sm text-gray-600">
            <span className="mb-1">Seleccione cuenta</span>

            <Select
              options={cuentasOptions}
              value={cuentaSelected}
              onChange={setCuentaSelected}
              isDisabled={!patrimonioSelected || (tipo === "SERVICIO" && servicios.length > 0)}
              isLoading={loadingCuentas}
              noOptionsMessage={() =>
                isExterior
                  ? "No hay cuentas USD validas para exterior"
                  : "No hay cuentas disponibles"
              }
              components={{
                Option: CustomOption,
                SingleValue: CustomSingleValue
              }}
            />
          </div>

          {/* SERVICIO */}
          {tipo === "SERVICIO" && (
            <>
              <div className="flex flex-col text-sm text-gray-600">
                <span>Categoría pago</span>
                <Select
                  options={categorias}
                  value={categoria}
                  onChange={setCategoria}
                  isLoading={loadingCategorias}
                  isClearable
                />
              </div>

              <div className="flex flex-col text-sm text-gray-600">
                <span>Entidad pago</span>
                <Select
                  options={entidades}
                  value={entidad}
                  onChange={setEntidad}
                  isLoading={loadingEntidades}
                  isDisabled={!categoria}
                  isSearchable
                  isClearable
                />
              </div>

              <div className="flex flex-col text-sm text-gray-600">
                <span>Suministro</span>
                <input
                  value={suministro}
                  onChange={(e) => setSuministro(e.target.value)}
                  className="border rounded-lg h-[42px] px-3"
                />
              </div>
            </>
          )}

          {/* INSTITUCION */}
          {tipo === "INSTITUCION" && (
            <div className="flex flex-col text-sm text-gray-600">
              <span>Tipo de pago</span>
              <Select
                options={entidades}
                value={tipoPago}
                onChange={setTipoPago}
                isLoading={loadingEntidades}
                isSearchable
                isClearable
              />
            </div>
          )}

          {/* MONTO */}
          {tipo !== "EXTERIOR" && (
            <div className="flex flex-col text-sm text-gray-600">
              <span className="mb-1">Monto aprobado</span>

              <input
                value={monto}
                onChange={(e) => setMonto(formatMonto(e.target.value))}
                className="border rounded-lg h-[42px] px-3"
              />
            </div>
          )}

        </div>

        {/* BOTON AGREGAR */}
        {tipo === "SERVICIO" && (
          <div className="max-w-[900px] mx-auto">
            <button
              onClick={agregarServicio}
              disabled={!categoria || !entidad || !suministro || montoNumber <= 0}
              className={`mt-4 px-6 py-2 rounded-lg ${categoria && entidad && suministro
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-400"
                }`}
            >
              + Agregar servicio
            </button>
          </div>
        )}

        {/* TABLA */}
        {tipo === "SERVICIO" && servicios.length > 0 && (
          <div className="max-w-[900px] mx-auto mt-8">

            <table className="w-full text-sm border rounded-lg overflow-hidden">

              <thead className="bg-blue-50 text-gray-700">
                <tr>
                  <th className="p-3 text-left">Categoría</th>
                  <th className="p-3 text-left">Entidad</th>
                  <th className="p-3 text-left">Suministro</th>
                  <th className="p-3 text-left">Importe</th>
                  <th className="p-3 text-left">Acciones</th>
                </tr>
              </thead>

              <tbody>
                {servicios.map((s, i) => (
                  <tr key={i} className="border-t">
                    <td className="p-3">{s.categoria}</td>
                    <td className="p-3">{s.entidad}</td>
                    <td className="p-3">{s.suministro}</td>
                    <td className="p-3">
                      {s.importe.toLocaleString("es-PE")}
                    </td>
                    <td className="p-3">
                      <button
                        onClick={() => eliminarServicio(i)}
                        className="p-2 hover:bg-[#0E1B4D] hover:text-white rounded"
                      >
                        <TrashIcon className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>

          </div>
        )}

        {tipo === "SERVICIO" && servicios.length > 0 && (
          <div className="max-w-[900px] mx-auto mt-4 text-sm space-y-2">

            <div className="flex justify-between items-center border-t pt-3">
              <span className="text-gray-500">Total servicios</span>
              <span className="font-semibold text-blue-600">
                {totalServicios.toLocaleString("es-PE")}
              </span>
            </div>

          </div>
        )}

        <div className="flex justify-between mt-12 max-w-[900px] mx-auto">

          <button
            onClick={onBack}
            className="border border-blue-600 text-blue-600 px-6 py-2 rounded-lg hover:bg-blue-50"
          >
            Anterior
          </button>

          <button
            onClick={handleNext}
            disabled={!isValid}
            className={`
              px-8 py-2 rounded-lg transition-all
              ${isValid
                ? "border border-[#0E1B4D] text-[#0E1B4D] hover:bg-[#0E1B4D] hover:text-white"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }
            `}
          >
            Continuar
          </button>

        </div>

      </div>

    </div>

  )
}
