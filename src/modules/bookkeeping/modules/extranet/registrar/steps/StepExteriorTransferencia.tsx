"use client"

import { ArrowLeftIcon } from "@heroicons/react/24/outline"
import Select from "react-select"
import { WizardStepper } from "../wizard/WizardStepper"

interface Props {
  step: number
  total: number
  data: any
  bancoGrupo?: string
  cuentaCargo?: any
  onChange: (data: any) => void
  onNext: () => void
  onBack: () => void
}

const bancosGrupo = ["BCP", "BBVA", "Scotiabank"]

const monedas = [
  { label: "Dolares", value: "USD" }
]

const monedasScotiabank = [
  { label: "Dolares americanos", value: "USD" },
  { label: "Euro", value: "EUR" },
  { label: "Franco Suizo", value: "CHF" },
  { label: "Dolar Canadiense", value: "CAD" },
  { label: "Libra esterlina", value: "GBP" },
  { label: "Yen", value: "JPY" }
]

const codigosGastoExterior = [
  { label: "Beneficiario", value: "BENEFICIARIO" },
  { label: "Ordenante", value: "ORDENANTE" }
]

const tiposCodigoBanco = [
  { label: "ABA", value: "ABA" },
  { label: "SWIFT", value: "SWIFT" },
  { label: "SORT CODE", value: "SORT_CODE" },
  { label: "TRANSIT NUMBER", value: "TRANSIT_NUMBER" }
]

const paises = [
  { label: "Peru", value: "PE" },
  { label: "Estados Unidos", value: "US" },
  { label: "Espana", value: "ES" }
]

const ciudades = [
  { label: "Lima", value: "LIMA" },
  { label: "New York", value: "NEW_YORK" },
  { label: "Madrid", value: "MADRID" }
]

const estados = [
  { label: "California", value: "CA" },
  { label: "Florida", value: "FL" },
  { label: "New York", value: "NY" }
]

const formatImporte = (value: string) => {
  const limpio = value.replace(/[^\d.]/g, "")
  const partes = limpio.split(".")
  const entero = partes[0]
  const decimal = partes[1]
  const enteroFormateado = Number(entero || 0).toLocaleString("es-PE")

  if (decimal !== undefined) {
    return `${enteroFormateado}.${decimal.slice(0, 2)}`
  }

  return enteroFormateado
}

export const StepExteriorTransferencia: React.FC<Props> = ({
  step,
  total,
  data,
  bancoGrupo,
  cuentaCargo,
  onChange,
  onNext,
  onBack
}) => {
  const form = {
    bancoGrupo: data?.bancoGrupo || bancoGrupo || "BCP",
    moneda: (data?.bancoGrupo || bancoGrupo) === "Scotiabank"
      ? monedasScotiabank[0]
      : monedas[0],
    monto: "",
    comision: null,
    usaIntermediario: false,
    intermediarioTipoCodigo: null,
    intermediarioCodigoBanco: "",
    intermediarioNombreBanco: "",
    intermediarioDireccion: "",
    intermediarioPais: null,
    intermediarioCiudad: null,
    intermediarioEstado: null,
    intermediarioCuentaBancoPagador: "",
    scotiaCodigoGastoExterior: null,
    scotiaInstrucciones: "",
    scotiaAceptaCondiciones: false,
    scotiaNumeroOrden: "",
    ...data
  }

  const setField = (field: string, value: any) => {
    onChange({
      ...form,
      [field]: value
    })
  }

  const handleSelectBancoGrupo = (bancoGrupo: string) => {
    if (bancoGrupo !== form.bancoGrupo) return

    onChange({
      ...form,
      bancoGrupo
    })
  }

  const montoNumber = Number(String(form.monto).replace(/,/g, "")) || 0

  const isScotiabank = form.bancoGrupo === "Scotiabank"

  const intermediarioValid = !form.usaIntermediario || Boolean(
    form.intermediarioTipoCodigo &&
    form.intermediarioCodigoBanco.trim() &&
    form.intermediarioNombreBanco.trim() &&
    form.intermediarioPais &&
    form.intermediarioCiudad &&
    form.intermediarioCuentaBancoPagador.trim()
  )

  const isValidBcp = Boolean(
    form.bancoGrupo &&
    form.moneda &&
    montoNumber > 0 &&
    form.comision &&
    intermediarioValid
  )

  const isValidScotiabank = Boolean(
    form.moneda &&
    montoNumber > 0 &&
    form.scotiaCodigoGastoExterior &&
    form.scotiaAceptaCondiciones &&
    form.scotiaNumeroOrden.trim()
  )

  const isValid = isScotiabank ? isValidScotiabank : isValidBcp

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
          Datos de la transferencia
        </h2>

        <WizardStepper current={step} total={total} />

        <div className="max-w-[1100px] mx-auto space-y-8">
          <div>
            <p className="text-sm text-gray-600 mb-2">Bancos del grupo:</p>
            <div className="flex gap-2">
              {bancosGrupo.map((banco) => {
                const isSelected = form.bancoGrupo === banco
                const isAvailable = isSelected

                return (
                  <button
                    key={banco}
                    type="button"
                    onClick={() => handleSelectBancoGrupo(banco)}
                    disabled={!isAvailable}
                    className={`h-8 px-5 rounded-full border text-sm ${
                      isSelected
                        ? "bg-blue-600 text-white border-blue-600"
                        : isAvailable
                          ? "bg-white text-gray-600 border-gray-300 hover:border-blue-500"
                          : "bg-white text-gray-500 border-gray-300 cursor-not-allowed"
                    }`}
                  >
                    {banco}
                  </button>
                )
              })}
            </div>
          </div>

          {isScotiabank ? (
            <>
              <div className="grid grid-cols-3 gap-6">
                <div className="flex flex-col text-sm text-gray-600">
                  <span className="mb-1">Cuenta de cargo</span>
                  <input
                    value={cuentaCargo?.numero || cuentaCargo?.value || ""}
                    disabled
                    className="border rounded-lg h-[42px] px-3 bg-gray-100 text-gray-500"
                  />
                </div>

                <div className="flex flex-col text-sm text-gray-600">
                  <span className="mb-1">Moneda</span>
                  <Select
                    options={monedasScotiabank}
                    value={form.moneda}
                    onChange={(value) => setField("moneda", value)}
                    placeholder="Seleccione"
                  />
                </div>

                <div className="flex flex-col text-sm text-gray-600">
                  <span className="mb-1">Importe a transferir</span>
                  <input
                    value={form.monto}
                    onChange={(e) => setField("monto", formatImporte(e.target.value))}
                    className="border rounded-lg h-[42px] px-3"
                    placeholder="Digite importe"
                  />
                </div>

                <div className="flex flex-col text-sm text-gray-600">
                  <span className="mb-1">Codigo de gasto del exterior</span>
                  <Select
                    options={codigosGastoExterior}
                    value={form.scotiaCodigoGastoExterior}
                    onChange={(value) => setField("scotiaCodigoGastoExterior", value)}
                    placeholder="Seleccione"
                  />
                </div>
              </div>

              <div className="flex flex-col text-sm text-gray-600">
                <span className="mb-1">Instrucciones adicionales y/o detalle de pago (opcional)</span>
                <textarea
                  value={form.scotiaInstrucciones}
                  onChange={(e) => setField("scotiaInstrucciones", e.target.value)}
                  className="border rounded-lg min-h-[96px] px-3 py-2"
                  placeholder="Instrucciones adicionales"
                />
              </div>

              <label className="flex items-center gap-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  checked={form.scotiaAceptaCondiciones}
                  onChange={(e) => setField("scotiaAceptaCondiciones", e.target.checked)}
                  className="accent-blue-600"
                />
                El cliente declara conocer y aceptar las condiciones relacionadas a las transferencias al exterior.
              </label>

              <div className="flex flex-col text-sm text-gray-600 max-w-[320px]">
                <span className="mb-1">Asignar numero de orden</span>
                <input
                  value={form.scotiaNumeroOrden}
                  onChange={(e) => setField("scotiaNumeroOrden", e.target.value)}
                  className="border rounded-lg h-[42px] px-3"
                  placeholder="Numero de orden"
                />
              </div>
            </>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-6 max-w-[650px]">
                <div className="flex flex-col text-sm text-gray-600">
                  <span className="mb-1">Tipo de moneda</span>
                  <Select
                    options={monedas}
                    value={form.moneda}
                    onChange={(value) => setField("moneda", value)}
                  />
                </div>

                <div className="flex flex-col text-sm text-gray-600">
                  <span className="mb-1">Monto a transferir</span>
                  <input
                    value={form.monto}
                    onChange={(e) => setField("monto", formatImporte(e.target.value))}
                    className="border rounded-lg h-[42px] px-3"
                    placeholder="Monto en dolares"
                  />
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-[#1E2A5A] mb-2">
                  Gastos y comisiones
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Selecciona el tipo de comision del banco del exterior
                </p>

                <div className="grid grid-cols-2 gap-4 max-w-[650px]">
                  {[
                    {
                      value: "ORDENANTE",
                      description: "Comision asumida por el ordenante"
                    },
                    {
                      value: "BENEFICIARIO",
                      description: "Comision asumida por el beneficiario"
                    }
                  ].map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setField("comision", option.value)}
                      className={`border rounded-lg p-4 text-left ${
                        form.comision === option.value
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-300 hover:border-blue-400"
                      }`}
                    >
                      <div className="flex gap-3">
                        <span className={`mt-1 h-4 w-4 rounded-full border flex items-center justify-center ${
                          form.comision === option.value ? "border-blue-600" : "border-gray-300"
                        }`}>
                          {form.comision === option.value && (
                            <span className="h-2 w-2 rounded-full bg-blue-600" />
                          )}
                        </span>
                        <div>
                          <p className="font-semibold text-sm text-gray-800">
                            Gastos OUR
                          </p>
                          <p className="text-xs text-gray-500">
                            {option.description}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold text-[#1E2A5A]">
                  Datos del banco intermediario (opcional)
                </h3>

                <label className="flex items-center gap-2 text-sm text-gray-700">
                  <input
                    type="checkbox"
                    checked={form.usaIntermediario}
                    onChange={(e) => setField("usaIntermediario", e.target.checked)}
                    className="accent-blue-600"
                  />
                  Incluir los datos del banco intermediario
                </label>

                {form.usaIntermediario && (
                  <div className="grid grid-cols-3 gap-6">
                    <div className="flex flex-col text-sm text-gray-600">
                      <span className="mb-1">Tipo de codigo de banco</span>
                      <Select
                        options={tiposCodigoBanco}
                        value={form.intermediarioTipoCodigo}
                        onChange={(value) => setField("intermediarioTipoCodigo", value)}
                        placeholder="Seleccione"
                      />
                    </div>

                    <div className="flex flex-col text-sm text-gray-600">
                      <span className="mb-1">Codigo de banco</span>
                      <input
                        value={form.intermediarioCodigoBanco}
                        onChange={(e) => setField("intermediarioCodigoBanco", e.target.value)}
                        className="border rounded-lg h-[42px] px-3"
                        placeholder="Codigo de banco"
                      />
                    </div>

                    <div className="flex flex-col text-sm text-gray-600">
                      <span className="mb-1">Nombre del banco</span>
                      <input
                        value={form.intermediarioNombreBanco}
                        onChange={(e) => setField("intermediarioNombreBanco", e.target.value)}
                        className="border rounded-lg h-[42px] px-3"
                        placeholder="Nombre del banco"
                      />
                    </div>

                <div className="flex flex-col text-sm text-gray-600">
                  <span className="mb-1">Direccion (opcional)</span>
                  <input
                    value={form.intermediarioDireccion}
                    onChange={(e) => setField("intermediarioDireccion", e.target.value)}
                    className="border rounded-lg h-[42px] px-3"
                    placeholder="Direccion"
                  />
                </div>

                <div className="flex flex-col text-sm text-gray-600">
                  <span className="mb-1">Pais</span>
                  <Select
                    options={paises}
                    value={form.intermediarioPais}
                    onChange={(value) => setField("intermediarioPais", value)}
                    placeholder="Seleccione"
                  />
                </div>

                <div className="flex flex-col text-sm text-gray-600">
                  <span className="mb-1">Ciudad</span>
                  <Select
                    options={ciudades}
                    value={form.intermediarioCiudad}
                    onChange={(value) => setField("intermediarioCiudad", value)}
                    placeholder="Seleccione"
                  />
                </div>

                <div className="flex flex-col text-sm text-gray-600">
                  <span className="mb-1">Estado (opcional)</span>
                  <Select
                    options={estados}
                    value={form.intermediarioEstado}
                    onChange={(value) => setField("intermediarioEstado", value)}
                    placeholder="Seleccione"
                    isClearable
                  />
                </div>

                <div className="flex flex-col text-sm text-gray-600">
                  <span className="mb-1">Cuenta del banco pagador</span>
                  <input
                    value={form.intermediarioCuentaBancoPagador}
                    onChange={(e) => setField("intermediarioCuentaBancoPagador", e.target.value)}
                    className="border rounded-lg h-[42px] px-3"
                    placeholder="Cuenta del banco pagador"
                  />
                </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        <div className="flex justify-between mt-12 max-w-[1100px] mx-auto">
          <button
            onClick={onBack}
            className="border border-blue-600 text-blue-600 px-6 py-2 rounded-lg"
          >
            Anterior
          </button>

          <button
            onClick={onNext}
            disabled={!isValid}
            className={`px-8 py-2 rounded-lg transition-all ${
              isValid
                ? "bg-blue-600 text-white hover:bg-blue-700"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            Continuar
          </button>
        </div>
      </div>
    </div>
  )
}
