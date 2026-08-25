"use client"

import { useEffect, useState } from "react"
import { ArrowLeftIcon, TrashIcon } from "@heroicons/react/24/outline"
import Select from "react-select"
import { WizardStepper } from "../wizard/WizardStepper"
import { useStepBeneficiario } from "../hooks/useStepBeneficiario"
import { toast } from "react-toastify"

export const StepBeneficiario = ({
  step,
  total,
  onNext,
  onBack,
  beneficiariosGlobal,
  setBeneficiariosGlobal,
  montoTotal,
  monedaCuentaCargo
}: any) => {

  const {
    form,
    handleChange,
    formatImporte,
    bancos,
    tiposCuenta,
    tiposDocumento,
    reglaCuenta,
    beneficiarios,
    setBeneficiarios,
    isValid,
    loadingDoc,
    titularBloqueado,
    agregar
  } = useStepBeneficiario()

  useEffect(() => {
    if (beneficiariosGlobal) {
      setBeneficiarios(beneficiariosGlobal)
    }
  }, [])

  useEffect(() => {
    setBeneficiariosGlobal(beneficiarios)
  }, [beneficiarios])

  const monedas = [
    { label: "Soles", value: "PEN" },
    { label: "Dólares", value: "USD" }
  ]

  const normalizeMoneda = (moneda?: string | null) => {
    const value = moneda?.trim().toUpperCase()

    if (!value) return null

    if (["SOL", "SOLES", "PEN", "S/"].includes(value)) {
      return "PEN"
    }

    if (["USD", "DOLARES", "DÓLARES", "$"].includes(value)) {
      return "USD"
    }

    return value
  }

  const getMonedaLabel = (moneda?: string | null) => {
    const normalized = normalizeMoneda(moneda)

    if (normalized === "PEN") return "Soles"
    if (normalized === "USD") return "Dólares"

    return moneda || "la moneda de origen"
  }

  const monedaCuenta = normalizeMoneda(monedaCuentaCargo)

  const [touchedCuenta, setTouchedCuenta] =
    useState(false)

  const [touchedDocumento, setTouchedDocumento] =
    useState(false)

  const totalBeneficiarios = beneficiarios.reduce(
    (acc, b) => acc + b.importe,
    0
  )

  const cuentaValida =
    !reglaCuenta
      ? true
      : form.cuenta?.length ===
      reglaCuenta.nroCaracteres

  const longitudMin =
    form.tipoDocumento?.longitudMin ?? 0

  const longitudMax =
    form.tipoDocumento?.longitudMax

  const longitudActual =
    form.numeroDocumento?.length || 0

  const documentoValido =
    longitudActual >= longitudMin &&
    (
      longitudMax == null ||
      longitudActual <= longitudMax
    )

  const isMontoValido = totalBeneficiarios === montoTotal

  const canContinue = beneficiarios.length > 0 && isMontoValido

  const eliminar = (index: number) => {
    const updated = beneficiarios.filter((_, i) => i !== index)
    setBeneficiarios(updated)
  }

  const handleAgregar = () => {

    if (form.moneda?.value !== monedaCuenta) {

      toast.warning(
        `No se puede transferir de ${getMonedaLabel(monedaCuentaCargo)} a ${form.moneda?.label || "otra moneda"}`
      );

      return;
    }

    agregar();
  };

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
          Detalles del Beneficiario
        </h2>

        <WizardStepper current={step} total={total} />

        <div className="grid grid-cols-3 gap-6 max-w-[1100px] mx-auto">

          {/* BANCO */}
          <div className="flex flex-col text-sm text-gray-600">
            <span className="mb-1">Entidad Financiera</span>
            <Select
              options={bancos}
              value={form.banco}
              onChange={(v) => handleChange("banco", v)}
              placeholder="Seleccione"
            />
          </div>

          {/* TIPO CUENTA */}
          <div className="flex flex-col text-sm text-gray-600">
            <span className="mb-1">Tipo de Cuenta</span>
            <Select
              options={tiposCuenta}
              value={form.tipoCuenta}
              onChange={(v) => handleChange("tipoCuenta", v)}
              placeholder="Seleccione"
            />
          </div>

          {/* CUENTA (DINÁMICA CON REGLA) */}
          <div className="flex flex-col text-sm text-gray-600">
            <span className="mb-1">N° de cuenta de beneficiario</span>
            <input
              value={form.cuenta}
              onChange={(e) => handleChange("cuenta", e.target.value)}
              onBlur={() =>
                setTouchedCuenta(true)
              }
              disabled={!reglaCuenta}
              maxLength={reglaCuenta?.nroCaracteres || 0}
              className={`
                border rounded-lg h-[42px] px-3
                ${
                  touchedCuenta &&
                  !cuentaValida
                    ? "border-red-500"
                    : ""
                }
              `}
              placeholder={
                reglaCuenta
                  ? `Máx ${reglaCuenta.nroCaracteres} caracteres`
                  : "Seleccione banco y tipo cuenta"
              }
            />
            <div className="h-5 mt-1">
              {
                touchedCuenta &&
                !cuentaValida && (
                  <span className="text-xs text-red-500">
                    Debe tener exactamente {reglaCuenta?.nroCaracteres} caracteres
                  </span>
                )
              }
            </div>
          </div>

          {/* CCI */}
          <div className="flex flex-col text-sm text-gray-600">
            <span className="mb-1">CCI (Opcional)</span>
            <input
              value={form.cci}
              onChange={(e) => handleChange("cci", e.target.value)}
              className="border rounded-lg h-[42px] px-3"
              placeholder="Ingrese CCI"
            />
          </div>

          {/* MONEDA */}
          <div className="flex flex-col text-sm text-gray-600">
            <span className="mb-1">Moneda</span>
            <Select
              options={monedas}
              value={form.moneda}
              onChange={(v) => handleChange("moneda", v)}
              placeholder="Seleccione"
            />
          </div>

          {/* IMPORTE */}
          <div className="flex flex-col text-sm text-gray-600">
            <span className="mb-1">Importe</span>
            <input
              value={form.importe}
              onChange={(e) => handleChange("importe", formatImporte(e.target.value))}
              className="border rounded-lg h-[42px] px-3"
              placeholder="0.00"
            />
          </div>

          {/* TIPO DOCUMENTO */}
          <div className="flex flex-col text-sm text-gray-600">
            <span className="mb-1">Tipo de documento</span>
            <Select
              options={tiposDocumento}
              value={form.tipoDocumento}
              onChange={(v) => handleChange("tipoDocumento", v)}
              placeholder="Seleccione"
            />
          </div>

          {/* NUMERO DOC */}
          <div className="flex flex-col text-sm text-gray-600">
            <span className="mb-1">Número de documento</span>
            <input
              value={form.numeroDocumento}
              onChange={(e) => handleChange("numeroDocumento", e.target.value)}
              onBlur={() =>
                setTouchedDocumento(true)
              }
              maxLength={
                form.tipoDocumento?.longitudMax ??
                undefined
              }
              className={`
                border rounded-lg h-[42px] px-3
                ${touchedDocumento &&
                              !documentoValido
                              ? "border-red-500"
                              : ""
                            }
              `}
              placeholder="Ingrese número"
            />
            <div className="h-5 mt-1">
              {
                touchedDocumento &&
                !documentoValido && (
                  <span className="text-xs text-red-500">
                    {
                      longitudMin === longitudMax
                        ? `Debe tener exactamente ${longitudMin} caracteres`
                        : longitudMax
                          ? `Debe tener entre ${longitudMin} y ${longitudMax} caracteres`
                          : `Debe tener al menos ${longitudMin} caracteres`
                    }
                  </span>
                )
              }
            </div>
          </div>

          {/* TITULAR */}
          <div className="flex flex-col text-sm text-gray-600">
            <span className="mb-1">Titular de la cuenta</span>
            <input
              value={form.titular}
              onChange={(e) => handleChange("titular", e.target.value)}
              readOnly={titularBloqueado}
              className={`border rounded-lg h-[42px] px-3 ${
                titularBloqueado ? "bg-gray-100 text-gray-500 cursor-not-allowed" : ""
              }`}
              placeholder={loadingDoc ? "Buscando..." : "Nombre completo"}
            />
          </div>

        </div>

        <div className="max-w-[1100px] mx-auto">

          <button
            onClick={handleAgregar}
            disabled={!isValid}
            className={`
              mt-6 px-6 py-2 rounded-lg
              ${isValid ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-400"}
            `}
          >
            + Agregar beneficiario
          </button>

        </div>

        {beneficiarios.length > 0 && (

          <div className="max-w-[1100px] mx-auto mt-8">

            <table className="w-full text-sm border rounded-lg overflow-hidden">

              <thead className="bg-blue-50 text-gray-700">
                <tr>
                  <th className="p-3 text-left">Entidad</th>
                  <th className="p-3 text-left">Titular</th>
                  <th className="p-3 text-left">Cuenta</th>
                  <th className="p-3 text-left">Moneda</th>
                  <th className="p-3 text-left">Importe</th>
                  <th className="p-3 text-left">Acciones</th>
                </tr>
              </thead>

              <tbody>

                {beneficiarios.map((b, i) => (
                  <tr key={i} className="border-t">
                    <td className="p-3">{b.banco}</td>
                    <td className="p-3">{b.titular}</td>
                    <td className="p-3">{b.cuenta}</td>
                    <td className="p-3">{b.moneda}</td>
                    <td className="p-3">{b.importe.toLocaleString("es-PE")}</td>
                    <td className="p-3">
                      <button
                        onClick={() => eliminar(i)}
                        className="p-2 hover:bg-[#0E1B4D] hover:text-white rounded"
                      >
                        <TrashIcon className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}

              </tbody>

            </table>
            <div className="mt-4 text-sm space-y-2">

              {/* FILA 1 */}
              <div className="flex justify-between items-center border-b pb-2">
                <span className="text-gray-500">Monto cuenta cargo</span>
                <span className="font-semibold">
                  {montoTotal?.toLocaleString("es-PE")}
                </span>
              </div>

              {/* FILA 2 */}
              <div className="flex justify-between items-center">
                <span className="text-gray-500">Total beneficiarios</span>
                <span
                  className={`font-semibold ${isMontoValido ? "text-green-600" : "text-red-500"
                    }`}
                >
                  {totalBeneficiarios.toLocaleString("es-PE")}
                </span>
              </div>

              {/* MENSAJE */}
              {!isMontoValido && (
                <div className="text-red-500 mt-2 text-right">
                  ⚠️ La suma de beneficiarios debe ser igual al monto total
                </div>
              )}

            </div>

          </div>

        )}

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
            className={`
              px-8 py-2 rounded-lg transition-all
              ${canContinue
                ? "bg-[#0E1B4D] text-white hover:bg-blue-600"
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
