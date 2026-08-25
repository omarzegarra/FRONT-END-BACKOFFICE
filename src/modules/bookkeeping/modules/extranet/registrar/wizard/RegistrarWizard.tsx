"use client"

import { useState } from "react"
import { StepCuentaCargo } from "../steps/StepCuentaCargo"
import { StepBeneficiario } from "../steps/StepBeneficiario"
import { StepDocumentoCarta } from "../steps/StepDocumentoCarta"
import { StepDocumentoImagenes } from "../steps/StepDocumentoImagenes"
import { RegistroForm } from "../interfaces/registrar.interface"
import { TipoRegistro } from "../types/registro-type"
import { registrarInstruccion } from "../service/registrar.service"
import { registrarInstruccionTesoreria } from "../../tesoreria/service/tesoreria.service"
import { toast } from "react-toastify"
import { StepCargaExcel } from "../steps/StepCargaExcel"
import { useAuthStore } from "@global/store/auth/useAuthStore"
import { StepExteriorTransferencia } from "../steps/StepExteriorTransferencia"
import { StepExteriorBeneficiario } from "../steps/StepExteriorBeneficiario"
import { StepExteriorBancoDestino } from "../steps/StepExteriorBancoDestino"
import { StepChequeBeneficiario } from "../steps/StepChequeBeneficiario"
import { StepChequeDocumentacion } from "../steps/StepChequeDocumentacion"
import { StepEntreCuentasTransferencia } from "../steps/StepEntreCuentasTransferencia"

interface Props {
  tipo: TipoRegistro
  origen?: "OPERACIONES" | "TESORERIA"
  onFinish: () => void
  onBack: () => void
}

const bancoExteriorPorCodigo: Record<number, string> = {
  2: "BCP",
  11: "BBVA",
  41: "Scotiabank"
}

type WizardStep =
  | "CUENTA"
  | "BENEFICIARIO"
  | "EXTERIOR_TRANSFERENCIA"
  | "EXTERIOR_BENEFICIARIO"
  | "EXTERIOR_BANCO_DESTINO"
  | "CHEQUE_BENEFICIARIO"
  | "CHEQUE_DOCUMENTACION"
  | "ENTRE_CUENTAS_TRANSFERENCIA"
  | "PDF"
  | "IMAGENES"
  | "EXCEL"

export const RegistrarWizard: React.FC<Props> = ({
  tipo,
  origen = "OPERACIONES",
  onFinish,
  onBack
}) => {

  const [step, setStep] = useState(0)

  const [form, setForm] = useState<RegistroForm>({
    cuentaCargo: null,
    beneficiarios: [],
    exteriorTransferencia: null,
    exteriorBeneficiario: null,
    exteriorBancoDestino: null,
    chequeBeneficiario: null,
    chequeDocumentacion: null,
    transferenciaEntreCuentas: null,
    cartaAdjunta: null,
    imagenes: [],
    archivoMasivo: null
  })

  const next = () => setStep(s => s + 1)

  const prev = () => {
    if (step === 0) {
      onBack()
      return
    }

    setStep(s => s - 1)
  }

  const userCode = useAuthStore((state) => state.code)

  const bancoExteriorCuentaCargo =
    bancoExteriorPorCodigo[Number(form.cuentaCargo?.cuenta?.codigoBanco)]

  const exteriorSteps: WizardStep[] =
    bancoExteriorCuentaCargo === "BCP"
      ? ["CUENTA", "EXTERIOR_TRANSFERENCIA", "EXTERIOR_BANCO_DESTINO", "EXTERIOR_BENEFICIARIO", "PDF", "IMAGENES"]
      : bancoExteriorCuentaCargo === "Scotiabank"
      ? ["CUENTA", "EXTERIOR_BANCO_DESTINO", "EXTERIOR_BENEFICIARIO", "EXTERIOR_TRANSFERENCIA", "PDF", "IMAGENES"]
      : ["CUENTA", "EXTERIOR_BENEFICIARIO", "EXTERIOR_BANCO_DESTINO", "PDF", "IMAGENES"]

  const stepsConfig: Partial<Record<TipoRegistro, WizardStep[]>> = {
    INSTRUCCION: ["CUENTA", "BENEFICIARIO", "PDF", "IMAGENES"],
    EXTERIOR: exteriorSteps,
    ENTRE_CUENTAS: ["ENTRE_CUENTAS_TRANSFERENCIA"],
    EMISION_CHEQUE: ["CUENTA", "CHEQUE_BENEFICIARIO", "CHEQUE_DOCUMENTACION"],
    SERVICIO: ["CUENTA", "PDF", "IMAGENES"],
    INSTITUCION: ["CUENTA", "PDF", "IMAGENES"],
    MASIVO: ["CUENTA", "PDF", "EXCEL"]
  }

  const steps = stepsConfig[tipo] ?? []

  const totalSteps = steps.length

  const currentStep = steps[step]

  const registrar = origen === "TESORERIA"
    ? registrarInstruccionTesoreria
    : registrarInstruccion

  const handleFinish = async () => {

    try {

      await registrar(
        form,
        tipo,
        userCode
      )

      toast.success("Se guardó correctamente")

      onFinish()

    } catch (error: any) {

      toast.error(
        error?.response?.data?.message ||
        "Error al registrar"
      )

    }
  }

  const handleFinishMasivo = async () => {

    try {

      await registrar(
        form,
        "MASIVO",
        userCode
      )

      toast.success("Carga masiva exitosa")

      onFinish()

    } catch (error: any) {

      toast.error(
        error?.response?.data?.message ||
        "Error en carga masiva"
      )

    }
  }

  const handleFinishExterior = async () => {
    await handleFinish()
  }

  const handleFinishCheque = async () => {
    await handleFinish()
  }

  const handleFinishEntreCuentas = async () => {
    await handleFinish()
  }

  return (

    <div className="p-6">

      {/* CUENTA */}
      <div className={currentStep === "CUENTA" ? "block" : "hidden"}>

        <StepCuentaCargo
          tipo={tipo}
          step={step + 1}
          total={totalSteps}
          data={form.cuentaCargo}
          onChange={(data: any) => {
            setForm(prev => ({
              ...prev,
              cuentaCargo: data,
              ...(tipo === "EXTERIOR"
                ? {
                    exteriorTransferencia: null,
                    exteriorBeneficiario: null,
                    exteriorBancoDestino: null
                  }
                : {})
            }))
          }}
          onNext={next}
          onBack={prev}
        />

      </div>

      {/* BENEFICIARIO */}
      <div className={currentStep === "BENEFICIARIO" ? "block" : "hidden"}>

        <StepBeneficiario
          step={step + 1}
          total={totalSteps}
          montoTotal={form.cuentaCargo?.monto}
          beneficiariosGlobal={form.beneficiarios}
          setBeneficiariosGlobal={(data: any[]) => {
            setForm(prev => ({
              ...prev,
              beneficiarios: data
            }))
          }}
          onNext={next}
          onBack={prev}
          monedaCuentaCargo={
            form.cuentaCargo?.cuenta?.moneda
          }
        />

      </div>

      {/* TRANSFERENCIA ENTRE CUENTAS */}
      {currentStep === "ENTRE_CUENTAS_TRANSFERENCIA" && (
        <div>

          <StepEntreCuentasTransferencia
            step={step + 1}
            total={totalSteps}
            data={form.transferenciaEntreCuentas}
            onChange={(data: any) => {
              setForm(prev => ({
                ...prev,
                transferenciaEntreCuentas: data
              }))
            }}
            onFinish={handleFinishEntreCuentas}
            onBack={prev}
          />

        </div>
      )}

      {/* BENEFICIARIO CHEQUE */}
      <div className={currentStep === "CHEQUE_BENEFICIARIO" ? "block" : "hidden"}>

        <StepChequeBeneficiario
          step={step + 1}
          total={totalSteps}
          data={form.chequeBeneficiario}
          onChange={(data: any) => {
            setForm(prev => ({
              ...prev,
              chequeBeneficiario: data
            }))
          }}
          onNext={next}
          onBack={prev}
        />

      </div>

      {/* TRANSFERENCIA EXTERIOR */}
      <div className={currentStep === "EXTERIOR_TRANSFERENCIA" ? "block" : "hidden"}>

        <StepExteriorTransferencia
          step={step + 1}
          total={totalSteps}
          data={form.exteriorTransferencia}
          bancoGrupo={bancoExteriorCuentaCargo}
          cuentaCargo={form.cuentaCargo?.cuenta}
          onChange={(data: any) => {
            setForm(prev => ({
              ...prev,
              exteriorTransferencia: data,
              cuentaCargo: {
                ...(prev.cuentaCargo ?? {}),
                monto: Number(String(data?.monto ?? "").replace(/,/g, "")) || 0
              }
            }))
          }}
          onNext={next}
          onBack={prev}
        />

      </div>

      {/* BENEFICIARIO EXTERIOR */}
      <div className={currentStep === "EXTERIOR_BENEFICIARIO" ? "block" : "hidden"}>

        <StepExteriorBeneficiario
          step={step + 1}
          total={totalSteps}
          data={form.exteriorBeneficiario}
          bancoGrupo={form.exteriorTransferencia?.bancoGrupo || bancoExteriorCuentaCargo}
          montoTotal={form.cuentaCargo?.monto}
          onChange={(data: any) => {
            setForm(prev => ({
              ...prev,
              exteriorBeneficiario: data
            }))
          }}
          onNext={next}
          onBack={prev}
        />

      </div>

      {/* BANCO DESTINO EXTERIOR */}
      <div className={currentStep === "EXTERIOR_BANCO_DESTINO" ? "block" : "hidden"}>

        <StepExteriorBancoDestino
          step={step + 1}
          total={totalSteps}
          data={form.exteriorBancoDestino}
          bancoGrupo={form.exteriorTransferencia?.bancoGrupo || bancoExteriorCuentaCargo}
          onChange={(data: any) => {
            setForm(prev => ({
              ...prev,
              exteriorBancoDestino: data
            }))
          }}
          onNext={next}
          onBack={prev}
        />

      </div>

      {/* DOCUMENTACION CHEQUE */}
      <div className={currentStep === "CHEQUE_DOCUMENTACION" ? "block" : "hidden"}>

        <StepChequeDocumentacion
          step={step + 1}
          total={totalSteps}
          data={form.chequeDocumentacion}
          onChange={(data: any) => {
            setForm(prev => ({
              ...prev,
              chequeDocumentacion: data
            }))
          }}
          onBack={prev}
          onFinish={handleFinishCheque}
        />

      </div>

      {/* PDF */}
      <div className={currentStep === "PDF" ? "block" : "hidden"}>

        <StepDocumentoCarta
          step={step + 1}
          total={totalSteps}
          form={form}
          setForm={setForm}
          onNext={next}
          onBack={prev}
        />

      </div>

      {/* IMAGENES */}
      <div className={currentStep === "IMAGENES" ? "block" : "hidden"}>

        <StepDocumentoImagenes
          step={step + 1}
          total={totalSteps}
          form={form}
          setForm={setForm}
          onBack={prev}
          onFinish={tipo === "EXTERIOR" ? handleFinishExterior : handleFinish}
        />

      </div>

      {/* EXCEL */}
      <div className={currentStep === "EXCEL" ? "block" : "hidden"}>

        <StepCargaExcel
          step={step + 1}
          total={totalSteps}
          archivo={form.archivoMasivo}
          setArchivo={(file: File | null) => {
            setForm(prev => ({
              ...prev,
              archivoMasivo: file
            }))
          }}
          onBack={prev}
          onFinish={handleFinishMasivo}
        />

      </div>

    </div>

  )
}
