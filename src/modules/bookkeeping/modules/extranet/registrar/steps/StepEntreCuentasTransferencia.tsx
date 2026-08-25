"use client"

import Select, { components } from "react-select"
import { ArrowLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline"
import { useEffect, useMemo, useState } from "react"
import { getBankLogo } from "modules/bookkeeping/modules/provisiones/const/bankLogoMap"
import { useStepCuentaCargo } from "../hooks/useStepCuentaCargo"
import { WizardStepper } from "../wizard/WizardStepper"
import { toast } from "react-toastify"

interface Props {
  step: number
  total: number
  data: any
  onChange: (data: any) => void
  onFinish: () => Promise<void> | void
  finishLabel?: string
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
  const limpio = value.replace(/[^\d.]/g, "")

  if (!limpio) return ""

  const partes = limpio.split(".")
  const entero = partes[0]
  const decimal = partes[1]
  const enteroFormateado = Number(entero || 0).toLocaleString("es-PE")

  if (decimal !== undefined) {
    return `${enteroFormateado}.${decimal.slice(0, 2)}`
  }

  return enteroFormateado
}

const parseNumber = (value: string) =>
  Number(String(value || "").replace(/,/g, "")) || 0

const formatMoney = (value: number) =>
  value.toLocaleString("es-PE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })

const getMonedaSymbol = (moneda?: string) =>
  moneda === "SOL" ? "S/" : moneda === "USD" ? "US$" : ""

export const StepEntreCuentasTransferencia: React.FC<Props> = ({
  step,
  total,
  data,
  onChange,
  onFinish,
  finishLabel = "Confirmar y Registrar",
  onBack
}) => {
  const {
    patrimonios,
    patrimonioSelected,
    handleSelectPatrimonio,
    cuentas,
    cuentaSelected,
    setCuentaSelected,
    loadingCuentas,
    loadPatrimonios
  } = useStepCuentaCargo()

  const [cuentaAbono, setCuentaAbono] = useState<any>(data?.cuentaAbono || null)
  const [monto, setMonto] = useState(data?.monto || "")
  const [tipoCambio, setTipoCambio] = useState(data?.tipoCambio || "")
  const [referencia, setReferencia] = useState(data?.referencia || "")
  const [beneficiarioPropio, setBeneficiarioPropio] = useState(data?.beneficiarioPropio || "")
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadPatrimonios()
  }, [])

  useEffect(() => {
    onChange({
      patrimonio: patrimonioSelected,
      cuentaCargo: cuentaSelected,
      cuentaAbono,
      monedaOrigen: cuentaSelected?.moneda || "",
      monedaDestino: cuentaAbono?.moneda || "",
      monto,
      tipoCambio,
      referencia,
      beneficiarioPropio
    })
  }, [patrimonioSelected, cuentaSelected, cuentaAbono, monto, tipoCambio, referencia, beneficiarioPropio])

  const cuentasAbono = useMemo(
    () => cuentas.filter((cuenta) => cuenta.value !== cuentaSelected?.value),
    [cuentas, cuentaSelected]
  )

  const monedasDiferentes = Boolean(
    cuentaSelected?.moneda &&
    cuentaAbono?.moneda &&
    cuentaSelected.moneda !== cuentaAbono.moneda
  )

  const montoNumber = parseNumber(monto)
  const tipoCambioNumber = parseNumber(tipoCambio)

  const monedaOrigen = cuentaSelected?.moneda || ""
  const monedaDestino = cuentaAbono?.moneda || ""

  const montoDestinoNumber =
    monedasDiferentes && montoNumber > 0 && tipoCambioNumber > 0
      ? monedaOrigen === "USD" && monedaDestino === "SOL"
        ? montoNumber * tipoCambioNumber
        : monedaOrigen === "SOL" && monedaDestino === "USD"
        ? montoNumber / tipoCambioNumber
        : montoNumber * tipoCambioNumber
      : 0

  const montoDestino = montoDestinoNumber > 0 ? formatMoney(montoDestinoNumber) : ""

  const calculoCambio =
    montoDestinoNumber > 0
      ? monedaOrigen === "USD" && monedaDestino === "SOL"
        ? `${getMonedaSymbol(monedaOrigen)} ${formatMoney(montoNumber)} x ${tipoCambio} = ${getMonedaSymbol(monedaDestino)} ${montoDestino}`
        : monedaOrigen === "SOL" && monedaDestino === "USD"
        ? `${getMonedaSymbol(monedaOrigen)} ${formatMoney(montoNumber)} / ${tipoCambio} = ${getMonedaSymbol(monedaDestino)} ${montoDestino}`
        : `${getMonedaSymbol(monedaOrigen)} ${formatMoney(montoNumber)} x ${tipoCambio} = ${getMonedaSymbol(monedaDestino)} ${montoDestino}`
      : ""

  const isValid = Boolean(
    patrimonioSelected &&
    cuentaSelected &&
    cuentaAbono &&
    montoNumber > 0 &&
    beneficiarioPropio.trim() &&
    (!monedasDiferentes || tipoCambioNumber > 0)
  )

  const handleSelectPatrimonioStep = async (option: any) => {
    setCuentaAbono(null)
    setMonto("")
    setTipoCambio("")
    setReferencia("")
    setBeneficiarioPropio("")
    await handleSelectPatrimonio(option)
  }

  const handleSelectCuentaCargo = (option: any) => {
    setCuentaSelected(option)

    if (option?.value === cuentaAbono?.value) {
      setCuentaAbono(null)
    }
  }

  const handleFinish = async () => {
    if (!isValid || loading) return

    if (cuentaSelected?.value === cuentaAbono?.value) {
      toast.warning("La cuenta de cargo y la cuenta de abono deben ser diferentes")
      return
    }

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
          Transferencia entre cuentas
        </h2>

        <WizardStepper current={step} total={total} />

        <div className="max-w-[1100px] mx-auto space-y-5">
          <div className="border border-blue-300 bg-blue-50 text-blue-800 rounded px-3 py-2 text-xs">
            Solo se muestran cuentas del <span className="font-semibold">mismo patrimonio</span> en cuenta de abono
          </div>

          <div className="grid grid-cols-3 gap-6">
            <div className="flex flex-col text-sm text-gray-600">
              <span className="mb-1">Patrimonio</span>
              <Select
                options={patrimonios}
                value={patrimonioSelected}
                onChange={handleSelectPatrimonioStep}
                placeholder="Seleccione"
                isClearable
              />
            </div>

            <div className="flex flex-col text-sm text-gray-600">
              <span className="mb-1">Importe a transferir</span>
              <input
                value={monto}
                onChange={(e) => setMonto(formatMonto(e.target.value))}
                className="border rounded h-[42px] px-3"
                placeholder="Digite importe"
              />
            </div>

            <div className="flex flex-col text-sm text-gray-600">
              <span className="mb-1">Cuenta de cargo (origen)</span>
              <Select
                options={cuentas}
                value={cuentaSelected}
                onChange={handleSelectCuentaCargo}
                isDisabled={!patrimonioSelected}
                isLoading={loadingCuentas}
                placeholder="Seleccione"
                components={{
                  Option: CustomOption,
                  SingleValue: CustomSingleValue
                }}
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            <div className="flex flex-col text-sm text-gray-600">
              <span className="mb-1">Cuenta de abono (destino: mismo patrimonio)</span>
              <Select
                options={cuentasAbono}
                value={cuentaAbono}
                onChange={setCuentaAbono}
                isDisabled={!cuentaSelected}
                isLoading={loadingCuentas}
                placeholder="Seleccione"
                components={{
                  Option: CustomOption,
                  SingleValue: CustomSingleValue
                }}
              />
            </div>

            <div className="flex flex-col text-sm text-gray-600">
              <span className="mb-1">Moneda origen</span>
              <input
                value={cuentaSelected?.moneda || ""}
                readOnly
                className="border rounded h-[42px] px-3 bg-white text-gray-700"
                placeholder="Moneda origen"
              />
            </div>

            <div className="flex flex-col text-sm text-gray-600">
              <span className="mb-1">Moneda destino</span>
              <input
                value={cuentaAbono?.moneda || ""}
                readOnly
                className="border rounded h-[42px] px-3 bg-white text-gray-700"
                placeholder="Moneda destino"
              />
            </div>
          </div>

          {monedasDiferentes && (
            <div className="border border-blue-500 rounded p-4 space-y-4">
              <div className="flex items-center gap-3 text-blue-700 text-xs font-semibold">
                <span className="h-3 w-3 rotate-45 bg-blue-600" />
                Operación de cambio detectada - monedas distintas
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="flex flex-col text-sm text-gray-600">
                  <span className="mb-1">Tipo de cambio (mesa de dinero)</span>
                  <input
                    value={tipoCambio}
                    onChange={(e) => setTipoCambio(formatMonto(e.target.value))}
                    className="border rounded h-[42px] px-3"
                    placeholder="Digite tipo de cambio"
                  />
                  {calculoCambio && (
                    <span className="mt-2 text-xs text-gray-500">
                      {calculoCambio}
                    </span>
                  )}
                </div>

                <div className="flex flex-col text-sm text-gray-600">
                  <span className="mb-1">Monto equivalente (Calculado RF 012)</span>
                  <input
                    value={montoDestino ? `${getMonedaSymbol(monedaDestino)} ${montoDestino}` : ""}
                    readOnly
                    className="border rounded h-[42px] px-3 bg-white text-gray-700 font-semibold"
                    placeholder="Calculado"
                  />
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-col text-sm text-gray-600">
            <span className="mb-1">Referencia / descripción</span>
            <input
              value={referencia}
              onChange={(e) => setReferencia(e.target.value)}
              className="border rounded h-[42px] px-3"
              placeholder="Digite Referencia / descripción"
            />
          </div>

          <div className="flex flex-col text-sm text-gray-600">
            <span className="mb-1">Beneficiario propio</span>
            <input
              value={beneficiarioPropio}
              onChange={(e) => setBeneficiarioPropio(e.target.value)}
              className="border rounded h-[42px] px-3"
              placeholder="Digite nombre del beneficiario"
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
            className={`px-7 py-2 rounded transition-all flex items-center gap-2 ${
              isValid && !loading
                ? "bg-blue-600 text-white hover:bg-blue-700"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            {loading ? "Registrando..." : finishLabel}
            <ChevronRightIcon className="w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
