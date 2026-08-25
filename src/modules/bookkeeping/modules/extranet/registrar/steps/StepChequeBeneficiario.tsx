"use client"

import { ArrowLeftIcon } from "@heroicons/react/24/outline"
import Select from "react-select"
import { WizardStepper } from "../wizard/WizardStepper"
import { useEffect, useState } from "react"
import { buscarDni, buscarRuc, listarTiposDocumento } from "../service/registrar.service"

interface Props {
  step: number
  total: number
  data: any
  onChange: (data: any) => void
  onNext: () => void
  onBack: () => void
}

export const StepChequeBeneficiario: React.FC<Props> = ({
  step,
  total,
  data,
  onChange,
  onNext,
  onBack
}) => {
  const [tiposDocumento, setTiposDocumento] = useState<any[]>([])
  const [loadingDoc, setLoadingDoc] = useState(false)
  const [touchedDocumento, setTouchedDocumento] = useState(false)
  const [docCache] = useState(new Map<string, string>())
  const [titularBloqueado, setTitularBloqueado] = useState(Boolean(data?.titularBloqueado))

  const form = {
    tipoDocumento: null,
    numeroDocumento: "",
    titularCuenta: "",
    titularBloqueado: false,
    ...data
  }

  useEffect(() => {
    const loadTiposDocumento = async () => {
      const tiposDocRes = await listarTiposDocumento()

      setTiposDocumento(
        tiposDocRes.map((t: any) => ({
          codigo: t.codigo,
          value: t.codigo,
          label: t.descripcion,
          longitudMin: t.longitudMin,
          longitudMax: t.longitudMax
        }))
      )
    }

    loadTiposDocumento()
  }, [])

  useEffect(() => {
    const buscar = async () => {
      if (!form.tipoDocumento || !form.numeroDocumento) return

      const codigo = form.tipoDocumento.codigo
      const numero = form.numeroDocumento
      const len = numero.length

      if (
        (codigo === "1" && len !== 8) ||
        (codigo === "6" && len !== 11)
      ) return

      if (docCache.has(numero)) {
        setTitularCuenta(docCache.get(numero) || "", true)
        return
      }

      try {
        setLoadingDoc(true)

        let nombre = ""

        if (codigo === "1") {
          const res = await buscarDni(numero)
          nombre = res.nombreCompleto
        }

        if (codigo === "6") {
          const res = await buscarRuc(numero)
          nombre = res.razonSocial
        }

        if (nombre) {
          docCache.set(numero, nombre)
          setTitularCuenta(nombre, true)
        } else {
          setTitularCuenta("", false)
        }
      } catch (e) {
        setTitularCuenta("", false)
      } finally {
        setLoadingDoc(false)
      }
    }

    const timeout = setTimeout(buscar, 400)

    return () => clearTimeout(timeout)
  }, [form.numeroDocumento, form.tipoDocumento])

  const setField = (field: string, value: any) => {
    onChange({
      ...form,
      [field]: value
    })
  }

  const setTitularCuenta = (value: string, bloqueado: boolean) => {
    setTitularBloqueado(bloqueado)
    onChange({
      ...form,
      titularCuenta: value,
      titularBloqueado: bloqueado
    })
  }

  const handleTipoDocumento = (value: any) => {
    onChange({
      ...form,
      tipoDocumento: value,
      numeroDocumento: "",
      titularCuenta: "",
      titularBloqueado: false
    })
    setTitularBloqueado(false)
    setTouchedDocumento(false)
  }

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

  const isValid = Boolean(
    form.tipoDocumento &&
    documentoValido &&
    form.titularCuenta.trim()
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
          Detalle de beneficiario
        </h2>

        <WizardStepper current={step} total={total} />

        <div className="grid grid-cols-3 gap-6 max-w-[1100px] mx-auto">
          <div className="flex flex-col text-sm text-gray-600">
            <span className="mb-1">Tipo de documento</span>
            <Select
              options={tiposDocumento}
              value={form.tipoDocumento}
              onChange={handleTipoDocumento}
              placeholder="Seleccione"
            />
          </div>

          <div className="flex flex-col text-sm text-gray-600">
            <span className="mb-1">Numero de documento</span>
            <input
              value={form.numeroDocumento}
              onChange={(e) => {
                setTitularBloqueado(false)
                onChange({
                  ...form,
                  numeroDocumento: e.target.value,
                  titularCuenta: "",
                  titularBloqueado: false
                })
              }}
              onBlur={() => setTouchedDocumento(true)}
              maxLength={longitudMax ?? undefined}
              className={`border rounded-lg h-[42px] px-3 ${
                touchedDocumento && !documentoValido ? "border-red-500" : ""
              }`}
              placeholder="Digite numero de documento"
            />
            <div className="h-5 mt-1">
              {touchedDocumento && !documentoValido && (
                <span className="text-xs text-red-500">
                  Debe tener {longitudMax ? `entre ${longitudMin} y ${longitudMax}` : `al menos ${longitudMin}`} caracteres
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col text-sm text-gray-600">
            <span className="mb-1">Titular de la cuenta</span>
            <input
              value={form.titularCuenta}
              onChange={(e) => setField("titularCuenta", e.target.value)}
              readOnly={titularBloqueado}
              className={`border rounded-lg h-[42px] px-3 ${
                titularBloqueado ? "bg-gray-100 text-gray-500 cursor-not-allowed" : ""
              }`}
              placeholder={loadingDoc ? "Buscando..." : "Digite Titular de la cuenta"}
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
