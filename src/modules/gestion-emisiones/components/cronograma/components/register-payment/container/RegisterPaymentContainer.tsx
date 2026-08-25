"use client";

import React from "react";
import { CustomModal } from "modules/ui/CustomModal/CustomModal";
import { RegisterPaymentModalProps } from "../types/register-payment.types";
import { useRegisterPayment } from "../hooks/useRegisterPayment";
import { PaymentTypeStep } from "../steps/PaymentTypeStep";
import { PaymentAmountStep } from "../steps/PaymentAmountStep";
import { PaymentConfirmStep } from "../steps/PaymentConfirmStep";

export const RegisterPaymentContainer = ({
  open,
  onClose,
  onConfirm,
  periodData,
  nemonico,
  usuario,
  isSubmitting = false,
  moneda,
  monedaComision,
}: RegisterPaymentModalProps) => {
  const {
    step,
    paymentType,
    setPaymentType,
    cuponSubtype,
    setCuponSubtype,
    monto,
    setMonto,
    montoObligacion,
    setMontoObligacion,
    montoComisionInput,
    setMontoComisionInput,
    montoAmortizacionInput,
    montoInteresInput,
    montoTotalCuponInput,
    handleAmortChange,
    handleInteresChange,
    handleTotalCuponChange,
    cuenta,
    setCuenta,
    cuentaComision,
    setCuentaComision,
    cuentas,
    loadingCuentas,
    cuentasComision,
    loadingCuentasComision,
    monedaCuentaPrincipal,
    monedaCuentaComision,
    esObligacionMixta,
    symbolMoneda,
    symbolComision,
    currenciesDiffer,
    currentSymbol,
    tieneComisionAdministrativa,
    comAdminDisabled,
    totalAmortDisabled,
    obligacionDisabled,
    amortizacionDisabled,
    interesDisabled,
    isInputDisabled,
    maxMonto,
    maxOblig,
    maxCom,
    maxAmort,
    maxInteres,
    maxTotalCupon,
    montoNum,
    montoObligNum,
    montoComNum,
    montoAmortNum,
    montoInteresNum,
    montoTotalCuponNum,
    isPaymentReady,
    handleNext,
    handleBack,
    resetAndClose,
    handleConfirmClick,
  } = useRegisterPayment({
    open,
    periodData,
    nemonico,
    usuario,
    moneda,
    monedaComision,
    onClose,
    onConfirm,
  });

  const cuentaSeleccionada = cuentas.find((option) => option.value === cuenta);
  const cuentaComisionSeleccionada = cuentasComision.find(
    (option) => option.value === cuentaComision,
  );

  const modalWidth =
    step === 1
      ? "min(560px, calc(100vw - 32px))"
      : step === 2
        ? "min(500px, calc(100vw - 32px))"
        : "min(440px, calc(100vw - 32px))";

  return (
    <CustomModal open={open} onClose={resetAndClose} width={modalWidth}>
      {step === 0 && (
        <PaymentTypeStep
          paymentType={paymentType}
          onChangeType={setPaymentType}
          onContinue={handleNext}
          comAdminDisabled={comAdminDisabled}
          tieneComisionAdministrativa={tieneComisionAdministrativa}
          totalAmortDisabled={totalAmortDisabled}
          obligacionDisabled={obligacionDisabled}
          symbolMoneda={symbolMoneda}
          symbolComision={symbolComision}
          currenciesDiffer={currenciesDiffer}
        />
      )}
      {step === 1 && (
        <PaymentAmountStep
          paymentType={paymentType}
          cuponSubtype={cuponSubtype}
          setCuponSubtype={setCuponSubtype}
          amortizacionDisabled={amortizacionDisabled}
          interesDisabled={interesDisabled}
          isInputDisabled={isInputDisabled}
          currenciesDiffer={currenciesDiffer}
          esObligacionMixta={esObligacionMixta}
          monto={monto}
          setMonto={setMonto}
          montoNum={montoNum}
          maxMonto={maxMonto}
          currentSymbol={currentSymbol}
          montoAmortizacionInput={montoAmortizacionInput}
          handleAmortChange={handleAmortChange}
          montoInteresInput={montoInteresInput}
          handleInteresChange={handleInteresChange}
          montoTotalCuponInput={montoTotalCuponInput}
          handleTotalCuponChange={handleTotalCuponChange}
          maxAmort={maxAmort}
          maxInteres={maxInteres}
          maxTotalCupon={maxTotalCupon}
          montoAmortNum={montoAmortNum}
          montoInteresNum={montoInteresNum}
          montoTotalCuponNum={montoTotalCuponNum}
          montoObligacion={montoObligacion}
          setMontoObligacion={setMontoObligacion}
          montoObligNum={montoObligNum}
          maxOblig={maxOblig}
          symbolMoneda={symbolMoneda}
          montoComisionInput={montoComisionInput}
          setMontoComisionInput={setMontoComisionInput}
          montoComNum={montoComNum}
          maxCom={maxCom}
          symbolComision={symbolComision}
          cuenta={cuenta}
          setCuenta={setCuenta}
          cuentaComision={cuentaComision}
          setCuentaComision={setCuentaComision}
          cuentas={cuentas}
          loadingCuentas={loadingCuentas}
          cuentasComision={cuentasComision}
          loadingCuentasComision={loadingCuentasComision}
          monedaCuentaPrincipal={monedaCuentaPrincipal}
          monedaCuentaComision={monedaCuentaComision}
          isPaymentReady={isPaymentReady}
          onPay={handleNext}
        />
      )}
      {step === 2 && (
        <PaymentConfirmStep
          currenciesDiffer={currenciesDiffer}
          paymentType={paymentType}
          symbolMoneda={symbolMoneda}
          symbolComision={symbolComision}
          currentSymbol={currentSymbol}
          montoNum={montoNum}
          montoObligNum={montoObligNum}
          montoComNum={montoComNum}
          cuenta={cuentaSeleccionada}
          cuentaComision={
            esObligacionMixta ? cuentaComisionSeleccionada : undefined
          }
          isSubmitting={isSubmitting}
          onBack={handleBack}
          onConfirm={handleConfirmClick}
        />
      )}
    </CustomModal>
  );
};
