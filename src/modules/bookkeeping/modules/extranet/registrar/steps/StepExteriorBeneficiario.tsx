"use client"

import { ArrowLeftIcon } from "@heroicons/react/24/outline"
import Select from "react-select"
import { WizardStepper } from "../wizard/WizardStepper"

interface Props {
  step: number
  total: number
  data: any
  bancoGrupo?: string
  montoTotal?: number
  onChange: (data: any) => void
  onNext: () => void
  onBack: () => void
}

const monedas = [
  { label: "Dolares", value: "USD" }
]

const gastos = [
  { label: "Beneficiario", value: "BENEFICIARIO" },
  { label: "Ordenante", value: "ORDENANTE" }
]

const bancosGrupo = ["BCP", "BBVA", "Scotiabank"]

const tiposCuenta = [
  { label: "Cuenta corriente", value: "CORRIENTE" },
  { label: "Cuenta de ahorros", value: "AHORROS" }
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

const formatosCuenta = [
  { label: "IBAN", value: "IBAN" },
  { label: "Cuenta bancaria", value: "CUENTA_BANCARIA" }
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

export const StepExteriorBeneficiario: React.FC<Props> = ({
  step,
  total,
  data,
  bancoGrupo,
  montoTotal,
  onChange,
  onNext,
  onBack
}) => {
  const bancoSeleccionado = bancoGrupo || data?.bancoGrupo || "BBVA"

  const form = {
    cuentaBeneficiario: "",
    nombreBeneficiario: "",
    direccionBeneficiario: "",
    moneda: monedas[0],
    importe: montoTotal ? montoTotal.toLocaleString("es-PE") : "",
    numeroAvance: "",
    gastos: null,
    referencia: "",
    bcpTipoCuenta: null,
    bcpNumeroCuenta: "",
    bcpDireccion: "",
    bcpPais: null,
    bcpCiudad: null,
    bcpEstado: null,
    scotiaNombreRazonSocial: "",
    scotiaPais: null,
    scotiaCiudad: "",
    scotiaDireccion: "",
    scotiaFormatoCuenta: null,
    scotiaCuentaAbono: "",
    ...data,
    bancoGrupo: bancoSeleccionado
  }

  const setField = (field: string, value: any) => {
    onChange({
      ...form,
      [field]: value
    })
  }

  const importeNumber = Number(String(form.importe).replace(/,/g, "")) || 0
  const isValidBbva = Boolean(
    form.cuentaBeneficiario &&
    form.nombreBeneficiario &&
    form.direccionBeneficiario &&
    form.moneda &&
    importeNumber > 0 &&
    form.gastos
  )

  const isValidBcp = Boolean(
    form.bcpTipoCuenta &&
    form.bcpNumeroCuenta.trim() &&
    form.bcpDireccion.trim() &&
    form.bcpPais &&
    form.bcpCiudad
  )

  const isValidScotiabank = Boolean(
    form.scotiaNombreRazonSocial.trim() &&
    form.scotiaPais &&
    form.scotiaCiudad.trim() &&
    form.scotiaDireccion.trim() &&
    form.scotiaFormatoCuenta &&
    form.scotiaCuentaAbono.trim()
  )

  const bancoNormalizado = String(form.bancoGrupo || "").toUpperCase()
  const isBcp = bancoNormalizado === "BCP"
  const isScotiabank = bancoNormalizado === "SCOTIABANK"
  const isValid = isBcp ? isValidBcp : isScotiabank ? isValidScotiabank : isValidBbva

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
          Datos del beneficiario
        </h2>

        <WizardStepper current={step} total={total} />

        <div className="max-w-[1100px] mx-auto space-y-6">
          <div>
            <p className="text-sm text-gray-600 mb-2">Bancos del grupo:</p>
            <div className="flex gap-2">
              {bancosGrupo.map((banco) => {
                const isSelected =
                  String(form.bancoGrupo || "").toUpperCase() === banco.toUpperCase()
                return (
                  <button
                    key={banco}
                    type="button"
                    disabled={!isSelected}
                    className={`h-8 px-5 rounded-full border text-sm ${
                      isSelected
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-white text-gray-500 border-gray-300 cursor-not-allowed"
                    }`}
                  >
                    {banco}
                  </button>
                )
              })}
            </div>
          </div>

          {isBcp ? (
            <div className="grid grid-cols-3 gap-6">
              <div className="flex flex-col text-sm text-gray-600">
                <span className="mb-1">Tipo de cuenta</span>
                <Select
                  options={tiposCuenta}
                  value={form.bcpTipoCuenta}
                  onChange={(value) => setField("bcpTipoCuenta", value)}
                  placeholder="Seleccione"
                />
              </div>

              <div className="flex flex-col text-sm text-gray-600">
                <span className="mb-1">Numero de cuenta</span>
                <input
                  value={form.bcpNumeroCuenta}
                  onChange={(e) => setField("bcpNumeroCuenta", e.target.value)}
                  className="border rounded-lg h-[42px] px-3"
                  placeholder="Numero de cuenta"
                />
              </div>

              <div className="flex flex-col text-sm text-gray-600">
                <span className="mb-1">Direccion</span>
                <input
                  value={form.bcpDireccion}
                  onChange={(e) => setField("bcpDireccion", e.target.value)}
                  className="border rounded-lg h-[42px] px-3"
                  placeholder="Direccion"
                />
              </div>

              <div className="flex flex-col text-sm text-gray-600">
                <span className="mb-1">Pais</span>
                <Select
                  options={paises}
                  value={form.bcpPais}
                  onChange={(value) => setField("bcpPais", value)}
                  placeholder="Seleccione"
                />
              </div>

              <div className="flex flex-col text-sm text-gray-600">
                <span className="mb-1">Ciudad</span>
                <Select
                  options={ciudades}
                  value={form.bcpCiudad}
                  onChange={(value) => setField("bcpCiudad", value)}
                  placeholder="Seleccione"
                />
              </div>

              <div className="flex flex-col text-sm text-gray-600">
                <span className="mb-1">Estado (opcional)</span>
                <Select
                  options={estados}
                  value={form.bcpEstado}
                  onChange={(value) => setField("bcpEstado", value)}
                  placeholder="Seleccione"
                  isClearable
                />
              </div>
            </div>
          ) : isScotiabank ? (
            <div className="grid grid-cols-3 gap-6">
              <div className="flex flex-col text-sm text-gray-600">
                <span className="mb-1">Nombre o razon social</span>
                <input
                  value={form.scotiaNombreRazonSocial}
                  onChange={(e) => setField("scotiaNombreRazonSocial", e.target.value)}
                  className="border rounded-lg h-[42px] px-3"
                  placeholder="Nombre o razon social"
                />
              </div>

              <div className="flex flex-col text-sm text-gray-600">
                <span className="mb-1">Pais</span>
                <Select
                  options={paises}
                  value={form.scotiaPais}
                  onChange={(value) => setField("scotiaPais", value)}
                  placeholder="Seleccione"
                />
              </div>

              <div className="flex flex-col text-sm text-gray-600">
                <span className="mb-1">Ciudad</span>
                <input
                  value={form.scotiaCiudad}
                  onChange={(e) => setField("scotiaCiudad", e.target.value)}
                  className="border rounded-lg h-[42px] px-3"
                  placeholder="Ciudad"
                />
              </div>

              <div className="flex flex-col text-sm text-gray-600">
                <span className="mb-1">Direccion</span>
                <input
                  value={form.scotiaDireccion}
                  onChange={(e) => setField("scotiaDireccion", e.target.value)}
                  className="border rounded-lg h-[42px] px-3"
                  placeholder="Direccion"
                />
              </div>

              <div className="flex flex-col text-sm text-gray-600">
                <span className="mb-1">Formato de cuenta</span>
                <Select
                  options={formatosCuenta}
                  value={form.scotiaFormatoCuenta}
                  onChange={(value) => setField("scotiaFormatoCuenta", value)}
                  placeholder="Seleccione"
                />
              </div>

              <div className="flex flex-col text-sm text-gray-600">
                <span className="mb-1">Cuenta de abono</span>
                <input
                  value={form.scotiaCuentaAbono}
                  onChange={(e) => setField("scotiaCuentaAbono", e.target.value)}
                  className="border rounded-lg h-[42px] px-3"
                  placeholder="Cuenta de abono"
                />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-6">
              <div className="flex flex-col text-sm text-gray-600">
                <span className="mb-1">Cuenta del beneficiario</span>
                <input
                  value={form.cuentaBeneficiario}
                  onChange={(e) => setField("cuentaBeneficiario", e.target.value)}
                  className="border rounded-lg h-[42px] px-3"
                  placeholder="Cuenta del beneficiario"
                />
              </div>

              <div className="flex flex-col text-sm text-gray-600">
                <span className="mb-1">Nombre del beneficiario</span>
                <input
                  value={form.nombreBeneficiario}
                  onChange={(e) => setField("nombreBeneficiario", e.target.value)}
                  className="border rounded-lg h-[42px] px-3"
                  placeholder="Nombre del beneficiario"
                />
              </div>

              <div className="flex flex-col text-sm text-gray-600">
                <span className="mb-1">Direccion del beneficiario</span>
                <input
                  value={form.direccionBeneficiario}
                  onChange={(e) => setField("direccionBeneficiario", e.target.value)}
                  className="border rounded-lg h-[42px] px-3"
                  placeholder="Direccion de banco pagador"
                />
              </div>

              <div className="flex flex-col text-sm text-gray-600">
                <span className="mb-1">Moneda</span>
                <Select
                  options={monedas}
                  value={form.moneda}
                  onChange={(value) => setField("moneda", value)}
                  isDisabled
                />
              </div>

              <div className="flex flex-col text-sm text-gray-600">
                <span className="mb-1">Importe</span>
                <input
                  value={form.importe}
                  onChange={(e) => setField("importe", formatImporte(e.target.value))}
                  className="border rounded-lg h-[42px] px-3"
                  placeholder="Importe"
                />
              </div>

              <div className="flex flex-col text-sm text-gray-600">
                <span className="mb-1">Numero avance (opcional)</span>
                <input
                  value={form.numeroAvance}
                  onChange={(e) => setField("numeroAvance", e.target.value)}
                  className="border rounded-lg h-[42px] px-3"
                  placeholder="Numero avance"
                />
              </div>

              <div className="flex flex-col text-sm text-gray-600">
                <span className="mb-1">Gastos</span>
                <Select
                  options={gastos}
                  value={form.gastos}
                  onChange={(value) => setField("gastos", value)}
                  placeholder="Seleccione"
                />
              </div>

              <div className="flex flex-col text-sm text-gray-600">
                <span className="mb-1">Referencia</span>
                <input
                  value={form.referencia}
                  onChange={(e) => setField("referencia", e.target.value)}
                  className="border rounded-lg h-[42px] px-3"
                  placeholder="Referencia"
                />
              </div>
            </div>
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
                ? "bg-[#0E1B4D] text-white hover:bg-blue-600"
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
