import { useCallback, useEffect, useState } from "react";
import { useCuentasPatrimonioQuery } from "modules/gestion-emisiones/hooks/queries/useCuentasPatrimonioQuery";
import { adaptCuentasPatrimonio } from "modules/gestion-emisiones/adapters/cuentas-patrimonio.adapter";
import { RegistrarPagoCuotaRequest } from "modules/gestion-emisiones/types/cronograma.types";
import {
  currencySymbol,
  buildPayloadsFromForm,
  obtenerMonedaEmision,
  obtenerMonedaComision,
  allocateCouponInterestFirst,
} from "../utils/payment.utils";
import {
  CronogramaPeriodRow,
  PaymentOption,
} from "../types/register-payment.types";

interface UseRegisterPaymentParams {
  open: boolean;
  periodData: CronogramaPeriodRow | null;
  nemonico: string;
  usuario: string;
  moneda?: string;
  monedaComision?: string;
  onClose: () => void;
  onConfirm: (
    payload: RegistrarPagoCuotaRequest | RegistrarPagoCuotaRequest[],
  ) => Promise<boolean>;
}

export type CuponSubtype = "total" | "amortizacion" | "interes";

const calcSaldosCupon = (raw: CronogramaPeriodRow["raw"] | undefined) => {
  if (!raw) return { saldoAmort: 0, saldoInt: 0 };

  // ── Valores reales del backend (fuente de verdad) ──
  if (
    raw.saldoAmortizacionPendiente != null &&
    raw.saldoInteresPendiente != null
  ) {
    return {
      saldoAmort: raw.saldoAmortizacionPendiente,
      saldoInt: raw.saldoInteresPendiente,
    };
  }

  // ── Fallback: cálculo proporcional (legacy) ──
  const cap = raw.capital ?? 0;
  const int = raw.interes ?? 0;
  const total = cap + int;
  const pend = raw.saldoObligacionPendiente ?? 0;
  if (total <= 0 || pend <= 0) return { saldoAmort: 0, saldoInt: 0 };
  if (pend >= total) return { saldoAmort: cap, saldoInt: int };
  const saldoAmort = Math.round(pend * (cap / total) * 100) / 100;
  const saldoInt = Math.round((pend - saldoAmort) * 100) / 100;
  return { saldoAmort, saldoInt };
};

export const useRegisterPayment = ({
  open,
  periodData,
  nemonico,
  usuario,
  moneda,
  monedaComision,
  onClose,
  onConfirm,
}: UseRegisterPaymentParams) => {
  const [step, setStep] = useState(0);
  const [paymentType, setPaymentType] = useState<PaymentOption>("obligacion");
  const [cuponSubtype, setCuponSubtype] = useState<CuponSubtype>("total");
  const [monto, setMonto] = useState("");
  const [montoObligacion, setMontoObligacion] = useState("");
  const [montoComisionInput, setMontoComisionInput] = useState("");
  const [montoAmortizacionInput, setMontoAmortizacionInput] = useState("");
  const [montoInteresInput, setMontoInteresInput] = useState("");
  const [montoTotalCuponInput, setMontoTotalCuponInput] = useState("");
  const [cuenta, setCuenta] = useState("");
  const [cuentaComision, setCuentaComision] = useState("");

  const raw = periodData?.raw;

  const symbolMoneda = currencySymbol(moneda);
  const symbolComision = currencySymbol(monedaComision);
  const tieneComisionAdministrativa =
    Number(raw?.totalComision ?? 0) > 0 ||
    Number(raw?.totalComisionBase ?? 0) > 0;
  const comAdminDisabled =
    !tieneComisionAdministrativa ||
    Number(raw?.saldoComisionPendiente ?? 0) <= 0.005;
  const totalAmortDisabled =
    Number(raw?.saldoObligacionPendiente ?? 0) <= 0.005;

  const monedaEmisionNorm = obtenerMonedaEmision(nemonico);
  const monedaComisionNorm = obtenerMonedaComision(monedaComision);
  const currenciesDiffer = monedaEmisionNorm !== monedaComisionNorm;
  const esObligacionMixta = currenciesDiffer && paymentType === "obligacion";
  const monedaCuentaPrincipal =
    paymentType === "comAdmin" ? monedaComisionNorm : monedaEmisionNorm;

  const { data: cuentasRaw = [], isLoading: loadingCuentas } =
    useCuentasPatrimonioQuery(monedaCuentaPrincipal);
  const { data: cuentasComisionRaw = [], isLoading: loadingCuentasComision } =
    useCuentasPatrimonioQuery(
      esObligacionMixta ? monedaComisionNorm : undefined,
      esObligacionMixta,
    );
  const cuentas = adaptCuentasPatrimonio(cuentasRaw);
  const cuentasComision = adaptCuentasPatrimonio(cuentasComisionRaw);

  // ─── Saldos proporcionales reales por componente ──────────────────────────
  const { saldoAmort, saldoInt } = calcSaldosCupon(raw);
  const maxAmort = saldoAmort;
  const maxInteres = saldoInt;
  const maxTotalCupon = raw?.saldoObligacionPendiente ?? 0;

  const amortizacionDisabled = maxAmort <= 0.005;
  const interesDisabled = maxInteres <= 0.005;
  const obligacionDisabled = comAdminDisabled || totalAmortDisabled;

  // ─── Helper para actualizar los campos de entrada según subtype ───────────
  const syncSubtypeInputs = useCallback(
    (subtype: CuponSubtype, rawData: typeof raw) => {
      if (!rawData) return;
      const { saldoAmort: sa, saldoInt: si } = calcSaldosCupon(rawData);
      const pend = rawData.saldoObligacionPendiente ?? 0;

      if (subtype === "amortizacion") {
        setMontoAmortizacionInput(sa.toFixed(2));
        setMontoInteresInput("0.00");
        setMontoTotalCuponInput(sa.toFixed(2));
        setMonto(sa.toFixed(2));
      } else if (subtype === "interes") {
        setMontoAmortizacionInput("0.00");
        setMontoInteresInput(si.toFixed(2));
        setMontoTotalCuponInput(si.toFixed(2));
        setMonto(si.toFixed(2));
      } else {
        setMontoAmortizacionInput(sa.toFixed(2));
        setMontoInteresInput(si.toFixed(2));
        setMontoTotalCuponInput(pend.toFixed(2));
        setMonto(pend.toFixed(2));
      }
    },
    [],
  );

  // ─── Reset e inicialización síncrona al abrir el modal ──────────────────────
  useEffect(() => {
    if (open && raw) {
      const defaultPaymentType: PaymentOption = !obligacionDisabled
        ? "obligacion"
        : !totalAmortDisabled
          ? "totalAmort"
          : !comAdminDisabled
            ? "comAdmin"
            : "obligacion";

      const defaultSubtype: CuponSubtype =
        amortizacionDisabled && interesDisabled
          ? "total"
          : amortizacionDisabled
            ? "interes"
            : "total";

      setStep(0);
      setPaymentType(defaultPaymentType);
      setCuponSubtype(defaultSubtype);
      setCuenta("");
      setCuentaComision("");

      if (defaultPaymentType === "comAdmin") {
        setMonto(raw.saldoComisionPendiente.toFixed(2));
      } else if (defaultPaymentType === "totalAmort") {
        syncSubtypeInputs(defaultSubtype, raw);
      } else {
        const pend = raw.saldoObligacionPendiente + raw.saldoComisionPendiente;
        setMonto(pend.toFixed(2));
        setMontoObligacion(raw.saldoObligacionPendiente.toFixed(2));
        setMontoComisionInput(raw.saldoComisionPendiente.toFixed(2));
      }
    }
  }, [
    obligacionDisabled,
    comAdminDisabled,
    open,
    raw,
    totalAmortDisabled,
    amortizacionDisabled,
    interesDisabled,
    syncSubtypeInputs,
  ]);

  // ─── Cambio síncrono de tipo de pago ────────────────────────────────────────
  const handlePaymentTypeChange = (type: PaymentOption) => {
    setPaymentType(type);
    setCuenta("");
    setCuentaComision("");
    if (!raw) return;
    if (type === "comAdmin") {
      setMonto(raw.saldoComisionPendiente.toFixed(2));
    } else if (type === "totalAmort") {
      syncSubtypeInputs(cuponSubtype, raw);
    } else {
      const pend = raw.saldoObligacionPendiente + raw.saldoComisionPendiente;
      setMonto(pend.toFixed(2));
      setMontoObligacion(raw.saldoObligacionPendiente.toFixed(2));
      setMontoComisionInput(raw.saldoComisionPendiente.toFixed(2));
    }
  };

  // ─── Handler síncrono de subtype: elimina el parpadeo de 0 en rojo ────────
  const handleSubtypeChange = (subtype: CuponSubtype) => {
    if (subtype === "amortizacion" && amortizacionDisabled) return;
    if (subtype === "interes" && interesDisabled) return;
    setCuponSubtype(subtype);
    syncSubtypeInputs(subtype, raw);
  };

  // ─── Handlers de edición de montos ────────────────────────────────────────

  const handleAmortChange = (val: string) => {
    setMontoAmortizacionInput(val);
    setMontoInteresInput("0.00");
    setMontoTotalCuponInput(val);
    setMonto(val);
  };

  const handleInteresChange = (val: string) => {
    setMontoInteresInput(val);
    setMontoAmortizacionInput("0.00");
    setMontoTotalCuponInput(val);
    setMonto(val);
  };

  const handleTotalCuponChange = (val: string) => {
    setMontoTotalCuponInput(val);
    setMonto(val);
    const numTot = parseFloat(val) || 0;
    const [c, i] = allocateCouponInterestFirst(numTot, maxAmort, maxInteres);
    setMontoAmortizacionInput(c.toFixed(2));
    setMontoInteresInput(i.toFixed(2));
  };

  // ─── Validaciones ─────────────────────────────────────────────────────────────

  const isInputDisabled = paymentType === "obligacion";

  const maxMonto = raw
    ? paymentType === "comAdmin"
      ? raw.saldoComisionPendiente
      : paymentType === "totalAmort"
        ? raw.saldoObligacionPendiente
        : raw.saldoObligacionPendiente + raw.saldoComisionPendiente
    : 0;

  const montoNum = parseFloat(monto) || 0;
  const isSingleMontoValid =
    isInputDisabled ||
    (!isNaN(montoNum) && montoNum > 0 && montoNum <= maxMonto + 0.001);

  const maxOblig = raw?.saldoObligacionPendiente ?? 0;
  const montoObligNum = parseFloat(montoObligacion) || 0;
  const isObligValid =
    isInputDisabled ||
    (!isNaN(montoObligNum) &&
      montoObligNum > 0 &&
      montoObligNum <= maxOblig + 0.001);

  const maxCom = raw?.saldoComisionPendiente ?? 0;
  const montoComNum = parseFloat(montoComisionInput) || 0;
  const isComValid =
    isInputDisabled ||
    (!isNaN(montoComNum) && montoComNum > 0 && montoComNum <= maxCom + 0.001);

  const montoAmortNum = parseFloat(montoAmortizacionInput) || 0;
  const montoInteresNum = parseFloat(montoInteresInput) || 0;
  const montoTotalCuponNum = parseFloat(montoTotalCuponInput) || 0;

  const isTotalCuponValid =
    cuponSubtype === "amortizacion"
      ? montoAmortNum > 0 && montoAmortNum <= maxAmort + 0.001
      : cuponSubtype === "interes"
        ? montoInteresNum > 0 && montoInteresNum <= maxInteres + 0.001
        : montoTotalCuponNum > 0 && montoTotalCuponNum <= maxTotalCupon + 0.001;

  const isFormValid =
    currenciesDiffer && paymentType === "obligacion"
      ? isObligValid && isComValid && maxOblig + maxCom > 0.005
      : paymentType === "totalAmort"
        ? isTotalCuponValid
        : isSingleMontoValid && maxMonto > 0.005;

  const cuentaPrincipalOk = Boolean(cuenta);
  const cuentaComisionOk = Boolean(!esObligacionMixta || cuentaComision);
  const isPaymentReady = isFormValid && cuentaPrincipalOk && cuentaComisionOk;

  const currentSymbol =
    paymentType === "comAdmin" ? symbolComision : symbolMoneda;

  // ─── Acciones ──────────────────────────────────────────────────────────────────

  const handleNext = () => setStep((prev) => prev + 1);
  const handleBack = () => setStep((prev) => prev - 1);

  const resetAndClose = () => {
    setStep(0);
    setMonto("");
    setMontoObligacion("");
    setMontoComisionInput("");
    setMontoAmortizacionInput("");
    setMontoInteresInput("");
    setMontoTotalCuponInput("");
    setCuponSubtype("total");
    setCuenta("");
    setCuentaComision("");
    onClose();
  };

  const handleConfirmClick = async () => {
    const payload = buildPayloadsFromForm({
      paymentType,
      raw,
      monto,
      montoObligacion,
      montoComisionInput,
      montoAmortizacionInput,
      montoInteresInput,
      currenciesDiffer,
      nemonico,
      monedaComision,
      cuenta,
      cuentaComision,
      usuario,
    });
    if (payload.length === 0) return;
    const success = await onConfirm(payload);
    if (success) resetAndClose();
  };

  return {
    // Estado UI
    step,
    paymentType,
    setPaymentType: handlePaymentTypeChange,
    cuponSubtype,
    setCuponSubtype: handleSubtypeChange,
    // Montos
    monto,
    setMonto,
    montoObligacion,
    setMontoObligacion,
    montoComisionInput,
    setMontoComisionInput,
    montoAmortizacionInput,
    setMontoAmortizacionInput,
    montoInteresInput,
    setMontoInteresInput,
    montoTotalCuponInput,
    setMontoTotalCuponInput,
    // Handlers Total Cupón
    handleAmortChange,
    handleInteresChange,
    handleTotalCuponChange,
    // Cuenta
    cuenta,
    setCuenta,
    cuentaComision,
    setCuentaComision,
    cuentas,
    loadingCuentas,
    cuentasComision,
    loadingCuentasComision,
    monedaCuentaPrincipal,
    monedaCuentaComision: monedaComisionNorm,
    esObligacionMixta,
    // Derivados
    raw,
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
    isFormValid,
    isPaymentReady,
    // Acciones
    handleNext,
    handleBack,
    resetAndClose,
    handleConfirmClick,
  };
};
