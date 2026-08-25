"use client"

import { ArrowLeftIcon } from "@heroicons/react/24/outline"
import Select from "react-select"
import { WizardStepper } from "../wizard/WizardStepper"

interface Props {
  step: number
  total: number
  data: any
  bancoGrupo?: string
  onChange: (data: any) => void
  onNext: () => void
  onBack: () => void
}

const bancosGrupo = ["BCP", "BBVA", "Scotiabank"]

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

const tiposCuentaScotiabank = [
  { label: "ABA", value: "ABA" },
  { label: "SWIFT", value: "SWIFT" }
]

export const StepExteriorBancoDestino: React.FC<Props> = ({
  step,
  total,
  data,
  bancoGrupo,
  onChange,
  onNext,
  onBack
}) => {
  const form = {
    bancoGrupo: data?.bancoGrupo || bancoGrupo || "BBVA",
    codigoSwift: "",
    banco: "",
    direccion: "",
    ciudadPais: "",
    codigoValidado: false,
    usaIntermediario: false,
    intermediarioSwift: "",
    intermediarioBanco: "",
    intermediarioDireccion: "",
    intermediarioCiudadPais: "",
    intermediarioCuenta: "",
    intermediarioValidado: false,
    bcpTipoCodigoBanco: null,
    bcpCodigoBanco: "",
    bcpBancoPagador: "",
    bcpDireccion: "",
    bcpSucursalAgencia: "",
    bcpPais: null,
    bcpCiudad: null,
    bcpEstado: null,
    scotiaTipoCuenta: null,
    scotiaNombreBanco: "",
    scotiaPais: null,
    scotiaCiudad: "",
    scotiaUsaIntermediario: false,
    scotiaIntermediarioTipoCuenta: null,
    scotiaIntermediarioNombreBanco: "",
    scotiaIntermediarioPais: null,
    scotiaIntermediarioCiudad: "",
    ...data
  }

  const setField = (field: string, value: any) => {
    onChange({
      ...form,
      [field]: value
    })
  }

  const handleValidarCodigo = () => {
    if (!form.codigoSwift.trim()) return

    onChange({
      ...form,
      codigoValidado: true,
      banco: "Banco A",
      direccion: "Lima 123",
      ciudadPais: "Lima, Peru"
    })
  }

  const handleValidarIntermediario = () => {
    if (!form.intermediarioSwift.trim()) return

    onChange({
      ...form,
      intermediarioValidado: true,
      intermediarioBanco: "Banco A",
      intermediarioDireccion: "Lima 123",
      intermediarioCiudadPais: "Lima, Peru"
    })
  }

  const handleSelectBancoGrupo = (bancoGrupo: string) => {
    if (bancoGrupo !== form.bancoGrupo) return

    onChange({
      bancoGrupo,
      codigoSwift: "",
      banco: "",
      direccion: "",
      ciudadPais: "",
      codigoValidado: false,
      usaIntermediario: false,
      intermediarioSwift: "",
      intermediarioBanco: "",
      intermediarioDireccion: "",
      intermediarioCiudadPais: "",
      intermediarioCuenta: "",
      intermediarioValidado: false,
      bcpTipoCodigoBanco: null,
      bcpCodigoBanco: "",
      bcpBancoPagador: "",
      bcpDireccion: "",
      bcpSucursalAgencia: "",
      bcpPais: null,
      bcpCiudad: null,
      bcpEstado: null
    })
  }

  const canContinueBcp = Boolean(
    form.bcpTipoCodigoBanco &&
    form.bcpCodigoBanco.trim() &&
    form.bcpBancoPagador.trim() &&
    form.bcpDireccion.trim() &&
    form.bcpPais &&
    form.bcpCiudad
  )

  const canContinueScotiabank = Boolean(
    form.scotiaTipoCuenta &&
    form.scotiaNombreBanco.trim() &&
    form.scotiaPais &&
    form.scotiaCiudad.trim() &&
    (
      !form.scotiaUsaIntermediario ||
      (
        form.scotiaIntermediarioTipoCuenta &&
        form.scotiaIntermediarioNombreBanco.trim() &&
        form.scotiaIntermediarioPais &&
        form.scotiaIntermediarioCiudad.trim()
      )
    )
  )

  const canContinue =
    form.bancoGrupo === "BCP"
      ? canContinueBcp
      : form.bancoGrupo === "Scotiabank"
      ? canContinueScotiabank
      : Boolean(
        form.codigoSwift.trim() &&
        form.banco.trim() &&
        form.direccion.trim() &&
        form.ciudadPais.trim()
      ) &&
      (
        !form.usaIntermediario ||
        (
          form.intermediarioSwift.trim() &&
          form.intermediarioBanco.trim() &&
          form.intermediarioDireccion.trim() &&
          form.intermediarioCiudadPais.trim() &&
          Boolean(form.intermediarioCuenta.trim())
        )
      )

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
          {form.bancoGrupo === "Scotiabank"
            ? "Datos del banco beneficiario"
            : "Datos del banco destino"}
        </h2>

        <WizardStepper current={step} total={total} />

        <div className="max-w-[1100px] mx-auto space-y-6">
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

          {form.bancoGrupo === "BCP" ? (
            <div className="grid grid-cols-3 gap-6">
              <div className="flex flex-col text-sm text-gray-600">
                <span className="mb-1">Tipo de codigo de banco</span>
                <Select
                  options={tiposCodigoBanco}
                  value={form.bcpTipoCodigoBanco}
                  onChange={(value) => setField("bcpTipoCodigoBanco", value)}
                  placeholder="Seleccione"
                />
              </div>

              <div className="flex flex-col text-sm text-gray-600">
                <span className="mb-1">Codigo de banco</span>
                <input
                  value={form.bcpCodigoBanco}
                  onChange={(e) => setField("bcpCodigoBanco", e.target.value)}
                  className="border rounded-lg h-[42px] px-3"
                  placeholder="Codigo de banco"
                />
              </div>

              <div className="flex flex-col text-sm text-gray-600">
                <span className="mb-1">Banco pagador</span>
                <input
                  value={form.bcpBancoPagador}
                  onChange={(e) => setField("bcpBancoPagador", e.target.value)}
                  className="border rounded-lg h-[42px] px-3"
                  placeholder="Banco pagador"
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
                <span className="mb-1">Sucursal o agencia banco pagador (opcional)</span>
                <input
                  value={form.bcpSucursalAgencia}
                  onChange={(e) => setField("bcpSucursalAgencia", e.target.value)}
                  className="border rounded-lg h-[42px] px-3"
                  placeholder="Sucursal o agencia"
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
          ) : form.bancoGrupo === "Scotiabank" ? (
            <div className="space-y-6">
              <div className="grid grid-cols-3 gap-6">
                <div className="flex flex-col text-sm text-gray-600">
                  <span className="mb-1">Tipo de cuenta</span>
                  <Select
                    options={tiposCuentaScotiabank}
                    value={form.scotiaTipoCuenta}
                    onChange={(value) => setField("scotiaTipoCuenta", value)}
                    placeholder="Seleccione"
                  />
                </div>

                <div className="flex flex-col text-sm text-gray-600">
                  <span className="mb-1">Nombre banco</span>
                  <input
                    value={form.scotiaNombreBanco}
                    onChange={(e) => setField("scotiaNombreBanco", e.target.value)}
                    className="border rounded-lg h-[42px] px-3"
                    placeholder="Nombre del banco"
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
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold text-[#1E2A5A]">
                  Datos del banco intermediario (opcional)
                </h3>

                <label className="flex items-center gap-2 text-sm text-gray-700">
                  <input
                    type="checkbox"
                    checked={form.scotiaUsaIntermediario}
                    onChange={(e) => setField("scotiaUsaIntermediario", e.target.checked)}
                    className="accent-blue-600"
                  />
                  Incluir los datos del banco intermediario
                </label>

                {form.scotiaUsaIntermediario && (
                  <div className="grid grid-cols-3 gap-6">
                    <div className="flex flex-col text-sm text-gray-600">
                      <span className="mb-1">Tipo de cuenta</span>
                      <Select
                        options={tiposCuentaScotiabank}
                        value={form.scotiaIntermediarioTipoCuenta}
                        onChange={(value) => setField("scotiaIntermediarioTipoCuenta", value)}
                        placeholder="Seleccione"
                      />
                    </div>

                    <div className="flex flex-col text-sm text-gray-600">
                      <span className="mb-1">Nombre del banco</span>
                      <input
                        value={form.scotiaIntermediarioNombreBanco}
                        onChange={(e) => setField("scotiaIntermediarioNombreBanco", e.target.value)}
                        className="border rounded-lg h-[42px] px-3"
                        placeholder="Nombre del banco"
                      />
                    </div>

                    <div className="flex flex-col text-sm text-gray-600">
                      <span className="mb-1">Pais</span>
                      <Select
                        options={paises}
                        value={form.scotiaIntermediarioPais}
                        onChange={(value) => setField("scotiaIntermediarioPais", value)}
                        placeholder="Seleccione"
                      />
                    </div>

                    <div className="flex flex-col text-sm text-gray-600">
                      <span className="mb-1">Ciudad</span>
                      <input
                        value={form.scotiaIntermediarioCiudad}
                        onChange={(e) => setField("scotiaIntermediarioCiudad", e.target.value)}
                        className="border rounded-lg h-[42px] px-3"
                        placeholder="Ciudad"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-[1fr_160px] gap-4 items-end">
                <div className="flex flex-col text-sm text-gray-600">
                  <span className="mb-1">Codigo swift/ABA</span>
                  <input
                    value={form.codigoSwift}
                    onChange={(e) => setField("codigoSwift", e.target.value)}
                    className="border rounded-lg h-[42px] px-3"
                    placeholder="Codigo swift/ABA"
                  />
                </div>

                <button
                  type="button"
                  disabled
                  className="h-[42px] bg-gray-300 text-white rounded-lg cursor-not-allowed"
                >
                  Validar codigo
                </button>
              </div>

              <div className="grid grid-cols-3 gap-6">
                <div className="flex flex-col text-sm text-gray-600">
                  <span className="mb-1">Banco</span>
                  <input
                    value={form.banco}
                    onChange={(e) => setField("banco", e.target.value)}
                    className="border rounded-lg h-[42px] px-3"
                    placeholder="Banco"
                  />
                </div>

                <div className="flex flex-col text-sm text-gray-600">
                  <span className="mb-1">Direccion</span>
                  <input
                    value={form.direccion}
                    onChange={(e) => setField("direccion", e.target.value)}
                    className="border rounded-lg h-[42px] px-3"
                    placeholder="Direccion"
                  />
                </div>

                <div className="flex flex-col text-sm text-gray-600">
                  <span className="mb-1">Ciudad / Pais</span>
                  <input
                    value={form.ciudadPais}
                    onChange={(e) => setField("ciudadPais", e.target.value)}
                    className="border rounded-lg h-[42px] px-3"
                    placeholder="Ciudad / Pais"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  checked={form.usaIntermediario}
                  onChange={(e) => setField("usaIntermediario", e.target.checked)}
                  className="accent-blue-600"
                />
                Deseo utilizar un banco intermediario
              </label>

              {form.usaIntermediario && (
                <div className="space-y-6">
                  <h3 className="font-semibold text-[#1E2A5A]">
                    Datos del banco intermediario
                  </h3>

                  <div className="grid grid-cols-[1fr_160px] gap-4 items-end">
                    <div className="flex flex-col text-sm text-gray-600">
                      <span className="mb-1">Codigo swift/ABA</span>
                      <input
                        value={form.intermediarioSwift}
                        onChange={(e) =>
                          onChange({
                            ...form,
                            intermediarioSwift: e.target.value,
                            intermediarioValidado: false,
                            intermediarioBanco: "",
                            intermediarioDireccion: "",
                            intermediarioCiudadPais: ""
                          })
                        }
                        className="border rounded-lg h-[42px] px-3"
                        placeholder="Codigo swift/ABA"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={handleValidarIntermediario}
                      disabled={!form.intermediarioSwift.trim()}
                      className="h-[42px] bg-blue-600 text-white rounded-lg disabled:bg-gray-300"
                    >
                      Validar codigo
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-6">
                    <div className="flex flex-col text-sm text-gray-600">
                      <span className="mb-1">Banco</span>
                      <input
                        value={form.intermediarioBanco}
                        onChange={(e) => setField("intermediarioBanco", e.target.value)}
                        className="border rounded-lg h-[42px] px-3"
                        placeholder="Banco"
                      />
                    </div>

                    <div className="flex flex-col text-sm text-gray-600">
                      <span className="mb-1">Direccion</span>
                      <input
                        value={form.intermediarioDireccion}
                        onChange={(e) => setField("intermediarioDireccion", e.target.value)}
                        className="border rounded-lg h-[42px] px-3"
                        placeholder="Direccion"
                      />
                    </div>

                    <div className="flex flex-col text-sm text-gray-600">
                      <span className="mb-1">Ciudad / Pais</span>
                      <input
                        value={form.intermediarioCiudadPais}
                        onChange={(e) => setField("intermediarioCiudadPais", e.target.value)}
                        className="border rounded-lg h-[42px] px-3"
                        placeholder="Ciudad / Pais"
                      />
                    </div>

                    <div className="flex flex-col text-sm text-gray-600">
                      <span className="mb-1">Numero de cuenta Banco Intermediario</span>
                      <input
                        value={form.intermediarioCuenta}
                        onChange={(e) => setField("intermediarioCuenta", e.target.value)}
                        className="border rounded-lg h-[42px] px-3"
                        placeholder="Numero de cuenta Banco Intermediario"
                      />
                    </div>
                  </div>
                </div>
              )}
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
            disabled={!canContinue}
            className={`px-8 py-2 rounded-lg transition-all ${
              canContinue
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
