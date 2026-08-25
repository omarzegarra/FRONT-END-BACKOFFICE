import { useForm } from "react-hook-form"
import { useGetFMParticipants } from "../../../hooks/useGetFMParticipants";
import { useCallback, useEffect, useRef, useState } from "react";
import { useGetFMInvesmentFundList } from "../../../../../hooks/useGetFMInvesmentFundList";
import { DEFAULT_VALUES_REDEMPTION_CALCULATOR, OPERATION_TYPE } from "../../../const";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { calculateRedemption } from "../../../services/calculator.service";

// Garantiza Number; cualquier valor no numérico devuelve 0
const toNum = (v: unknown): number => {
  const n = Number(v);
  return isFinite(n) ? n : 0;
};

const roundTo2 = (n: number): number => Math.round(n * 100) / 100;

export const useRedemptionCalculator = () => {
  const setLoader = useLoaderStore((state) => state.setLoader);
  const { control, watch, setValue } = useForm({
    defaultValues: DEFAULT_VALUES_REDEMPTION_CALCULATOR,
    mode: "all",
  });

  const [searchParticipant, setSearchParticipant] = useState('');
  const [isQuotasFocused, setIsQuotasFocused] = useState(false);
  const [quotasExceeded, setQuotasExceeded] = useState(false);
  const [netAmountExceeded, setNetAmountExceeded] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [maxQuotasAvailable, setMaxQuotasAvailable] = useState(0);
  const [maxNetAmountAvailable, setMaxNetAmountAvailable] = useState(0);
  const [incomeTaxRate, setIncomeTaxRate] = useState(0);
  const [constantsLoaded, setConstantsLoaded] = useState(false);

  const constantsRef = useRef({ valorCuota: 0, costoPromedio: 0, tasaImprnt: 0, totalCuotasParticipe: 0 });

  // Snapshot del último cálculo exitoso, para deshabilitar el botón mientras
  // los valores de entrada no cambien respecto de este snapshot.
  const lastCalculatedRef = useRef<{
    operationType: string;
    quotasAmount: number;
    netAmount: number;
  } | null>(null);

  const investmentFund = watch('investmentFund');
  const selectedFundCode = investmentFund ? String(investmentFund) : '';

  const { participantsList, isFetchingParticipants } = useGetFMParticipants(selectedFundCode, searchParticipant);
  const { investmentFundList, isFetchingInvesmentFundList } = useGetFMInvesmentFundList();

  const participant = watch('participant');
  const operationType = watch('operationType');
  const quotasAmountWatched = watch('quotasAmount');
  const netAmountWatched = watch('netAmount');
  const isTotalOperation = operationType === OPERATION_TYPE.TOTAL;
  const isNetAmountOperation = operationType === OPERATION_TYPE.NET_AMOUNT;
  const isPartialOperation = operationType === OPERATION_TYPE.PARTIAL;

  // En Rescate Total y Cálculo por importe Neto el campo número de cuotas queda bloqueado.
  const quotasDisabled = isTotalOperation || isNetAmountOperation;
  // El importe neto se edita solamente en modo "Cálculo por importe Neto".
  const netAmountDisabled = !isNetAmountOperation;
  // El selector de tipo de operación se habilita una vez cargadas las constantes del partícipe.
  const operationTypeDisabled = !constantsLoaded;

  // El botón "Calcular" se deshabilita tras un cálculo exitoso mientras los valores
  // de entrada (tipo de operación + cuotas/importe neto) coincidan con el snapshot
  // del último cálculo. Cualquier edición posterior vuelve a habilitarlo.
  const calculateDisabled =
    isCalculated &&
    lastCalculatedRef.current !== null &&
    lastCalculatedRef.current.operationType === operationType &&
    lastCalculatedRef.current.quotasAmount === toNum(quotasAmountWatched) &&
    lastCalculatedRef.current.netAmount === toNum(netAmountWatched);

  // ── Reacciones al cambio de tipo de operación ─────────────────────
  useEffect(() => {
    if (!constantsLoaded) return;

    // Limpia los campos calculados al cambiar de modo para evitar datos obsoletos.
    setValue('grossAmount', 0);
    setValue('redemptionFee', 0);
    setValue('incomeTax', 0);
    setIsCalculated(false);
    setQuotasExceeded(false);
    setNetAmountExceeded(false);
    lastCalculatedRef.current = null;

    if (isTotalOperation) {
      const total = constantsRef.current.totalCuotasParticipe;
      if (total > 0) setValue('quotasAmount', total);
      setValue('netAmount', 0);
      return;
    }

    if (isNetAmountOperation) {
      // El número de cuotas lo devolverá el endpoint después del cálculo.
      setValue('quotasAmount', 0);
      setValue('netAmount', 0);
      return;
    }

    if (isPartialOperation) {
      setValue('quotasAmount', 0);
      setValue('netAmount', 0);
    }
  }, [operationType, isTotalOperation, isNetAmountOperation, isPartialOperation, constantsLoaded, setValue]);

  // ── Reset al cambiar de fondo mutuo ────────────────────────────────
  useEffect(() => {
    setSearchParticipant('');
    setValue('participant', null);
    setValue('operationType', '');
    setValue('quotasAmount', 0);
    setValue('quotaValue', 0);
    setValue('grossAmount', 0);
    setValue('redemptionFee', 0);
    setValue('incomeTax', 0);
    setValue('netAmount', 0);
    setValue('averageCost', 0);
    setIsCalculated(false);
    setMaxQuotasAvailable(0);
    setMaxNetAmountAvailable(0);
    setIncomeTaxRate(0);
    setQuotasExceeded(false);
    setNetAmountExceeded(false);
    setConstantsLoaded(false);
    constantsRef.current = { valorCuota: 0, costoPromedio: 0, tasaImprnt: 0, totalCuotasParticipe: 0 };
    lastCalculatedRef.current = null;
  }, [investmentFund, setValue]);

  // ── Llamada inicial al seleccionar fondo + partícipe → obtener constantes ──
  useEffect(() => {
    if (!selectedFundCode || !participant) return;

    // Reset campos calculados al cambiar partícipe
    setValue('operationType', '');
    setValue('quotasAmount', 0);
    setValue('quotaValue', 0);
    setValue('grossAmount', 0);
    setValue('redemptionFee', 0);
    setValue('incomeTax', 0);
    setValue('netAmount', 0);
    setValue('averageCost', 0);
    setIsCalculated(false);
    setQuotasExceeded(false);
    setNetAmountExceeded(false);
    setConstantsLoaded(false);
    lastCalculatedRef.current = null;

    const fetchConstants = async () => {
      try {
        const response = await calculateRedemption({
          codigoFondo: selectedFundCode,
          codigoParticipe: String(participant),
          importeNeto: 1,
          numeroCuotas: 0,
        });

        console.log('Respuesta constantes (llamada inicial):', response);

        if (response?.data) {
          // El endpoint puede retornar estos campos como string; normalizar a Number.
          const valorCuota = toNum(response.data.valorCuota);
          const costoPromedio = toNum(response.data.costoPromedio);
          const tasaImprnt = toNum(response.data.tasaImprnt);
          const totalCuotasParticipe = toNum(response.data.totalCuotasParticipe);

          constantsRef.current = { valorCuota, costoPromedio, tasaImprnt, totalCuotasParticipe };

          // Poblar campos constantes en la vista
          setValue('quotaValue', valorCuota);
          setValue('averageCost', parseFloat(costoPromedio.toFixed(4)));

          setMaxQuotasAvailable(totalCuotasParticipe);
          setIncomeTaxRate(tasaImprnt > 0 ? 5 : 0);
          setConstantsLoaded(true);
        }
      } catch (error) {
        console.error('Error al obtener constantes del partícipe:', error);
        toast.error('Error al cargar datos del partícipe');
      }
    };

    fetchConstants();
  }, [selectedFundCode, participant, setValue]);

  // ── Callbacks de UI ────────────────────────────────────────────────
  const onQuotasFocus = useCallback(() => {
    setIsQuotasFocused(true);
  }, []);

  const onQuotasBlur = useCallback(() => {
    setIsQuotasFocused(false);
    if (maxQuotasAvailable > 0) {
      setQuotasExceeded(toNum(watch('quotasAmount')) > maxQuotasAvailable);
    }
  }, [watch, maxQuotasAvailable]);

  const onNetAmountBlur = useCallback(() => {
    // La validación de límite de importe neto se realiza al momento de calcular
  }, []);

  // ── Cálculo forward (endpoint): cuotas → simularRescate(importeNeto=0, numeroCuotas=X) ──
  const calculateForward = useCallback(async () => {
    const cuotas = toNum(watch('quotasAmount'));

    const response = await calculateRedemption({
      codigoFondo: selectedFundCode,
      codigoParticipe: String(participant),
      importeNeto: 0,
      numeroCuotas: cuotas,
    });

    console.log('Respuesta simularRescate (desde cuotas):', response);

    if (response?.data) {
      // El endpoint puede retornar estos campos como string; normalizar a Number
      // antes de comparar o guardar, para evitar comparaciones lexicográficas.
      const numeroCuotas = toNum(response.data.numeroCuotas);
      const importeBruto = toNum(response.data.importeBruto);
      const comision = toNum(response.data.comision);
      const costoPromedio = toNum(response.data.costoPromedio);
      const tasaImprnt = toNum(response.data.tasaImprnt);
      const impuestoRenta = toNum(response.data.impuestoRenta);
      const respValorCuota = toNum(response.data.valorCuota);
      const totalCuotasParticipe = toNum(response.data.totalCuotasParticipe);

      // Regla de negocio: importeNeto = importeBruto - comision - impuesto
      const computedNetAmount = roundTo2(importeBruto - comision - impuestoRenta);

      // Nuevo límite: (valorCuota * totalCuotasParticipe) - (comision + impuestoRenta)
      const netAmountLimit = roundTo2((totalCuotasParticipe * respValorCuota) - (comision + impuestoRenta));
      setMaxQuotasAvailable(totalCuotasParticipe);
      setMaxNetAmountAvailable(netAmountLimit);
      setIncomeTaxRate(tasaImprnt > 0 ? 5 : 0);

      const netExceeded = computedNetAmount > netAmountLimit;
      setNetAmountExceeded(netExceeded);
      setQuotasExceeded(numeroCuotas > totalCuotasParticipe);

      if (netExceeded) {
        // Validación activada: no llenar campos de salida
        toast.error("El importe neto excede el límite disponible. Por favor, intente nuevamente con un cálculo válido.");
        return;
      }

      setValue('quotasAmount', numeroCuotas);
      setValue('quotaValue', respValorCuota);
      setValue('grossAmount', importeBruto);
      setValue('redemptionFee', comision);
      setValue('averageCost', parseFloat(costoPromedio.toFixed(4)));
      setValue('incomeTax', impuestoRenta);
      setValue('netAmount', computedNetAmount);

      lastCalculatedRef.current = {
        operationType,
        quotasAmount: numeroCuotas,
        netAmount: computedNetAmount,
      };
      setIsCalculated(true);
      toast.success("Cálculo realizado con éxito");
    }
  }, [watch, selectedFundCode, participant, setValue, operationType]);

  // ── Cálculo inverse (endpoint): importe neto → campos ─────────────
  const calculateInverse = useCallback(async () => {
    const currentNetAmount = toNum(watch('netAmount'));

    const response = await calculateRedemption({
      codigoFondo: selectedFundCode,
      codigoParticipe: String(participant),
      importeNeto: currentNetAmount,
      numeroCuotas: 0,
    });

    console.log('Respuesta simularRescate:', response);

    if (response?.data) {
      // El endpoint puede retornar estos campos como string; normalizar a Number
      // antes de comparar o guardar, para evitar comparaciones lexicográficas.
      const totalCuotasParticipe = toNum(response.data.totalCuotasParticipe);
      const valorCuota = toNum(response.data.valorCuota);
      const numeroCuotas = toNum(response.data.numeroCuotas);
      const importeBruto = toNum(response.data.importeBruto);
      const comision = toNum(response.data.comision);
      const costoPromedio = toNum(response.data.costoPromedio);
      const tasaImprnt = toNum(response.data.tasaImprnt);
      const impuestoRenta = toNum(response.data.impuestoRenta);

      // Nuevo límite: (valorCuota * totalCuotasParticipe) - (comision + impuestoRenta)
      const netAmountLimit = roundTo2((totalCuotasParticipe * valorCuota) - (comision + impuestoRenta));
      setMaxNetAmountAvailable(netAmountLimit);
      setMaxQuotasAvailable(totalCuotasParticipe);
      setIncomeTaxRate(tasaImprnt > 0 ? 5 : 0);

      const netExceeded = currentNetAmount > netAmountLimit;
      setNetAmountExceeded(netExceeded);
      setQuotasExceeded(numeroCuotas > totalCuotasParticipe);

      if (netExceeded) {
        // Validación activada: limpiar campos de salida para no confundir con un cálculo previo
        setValue('quotasAmount', 0);
        setValue('grossAmount', 0);
        setValue('redemptionFee', 0);
        setValue('incomeTax', 0);
        setIsCalculated(false);
        lastCalculatedRef.current = null;
        toast.error("El importe neto excede el límite disponible. Por favor, intente nuevamente con un cálculo válido.");
        return;
      }

      setValue('quotasAmount', numeroCuotas);
      setValue('quotaValue', valorCuota);
      setValue('grossAmount', importeBruto);
      setValue('redemptionFee', comision);
      setValue('averageCost', parseFloat(costoPromedio.toFixed(4)));
      setValue('incomeTax', impuestoRenta);

      lastCalculatedRef.current = {
        operationType,
        quotasAmount: toNum(numeroCuotas),
        netAmount: currentNetAmount,
      };
      setIsCalculated(true);
      toast.success("Cálculo realizado con éxito");
    }
  }, [watch, selectedFundCode, participant, setValue, operationType]);

  // ── Submit ─────────────────────────────────────────────────────────
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // La dirección del cálculo la determina el tipo de operación:
    //   NET_AMOUNT → inverse (se parte del importe neto)
    //   TOTAL / PARTIAL → forward (se parte del número de cuotas)
    const isForward = !isNetAmountOperation;
    const errors: string[] = [];

    if (!participant) errors.push('Debe seleccionar un partícipe');
    if (!investmentFund) errors.push('Debe seleccionar un fondo mutuo');
    if (!operationType) errors.push('Debe seleccionar un tipo de operación');
    if (!constantsLoaded) errors.push('Esperando datos del partícipe');

    if (isForward) {
      const cuotas = toNum(watch('quotasAmount'));
      if (cuotas <= 0) errors.push('Debe ingresar el número de cuotas');
      if (maxQuotasAvailable > 0 && cuotas > maxQuotasAvailable) {
        setQuotasExceeded(true);
        errors.push('El número de cuotas supera el límite disponible');
      }
    } else {
      const currentNetAmount = toNum(watch('netAmount'));
      if (currentNetAmount <= 0) errors.push('Debe ingresar el importe neto');
    }

    if (errors.length > 0) {
      errors.forEach((msg) => toast.warning(msg));
      return;
    }

    // ── Validación específica de Rescate Parcial ──
    // Debe quedar como saldo al menos 1 cuota después de la simulación.
    if (operationType === OPERATION_TYPE.PARTIAL) {
      const totalCuotas = constantsRef.current.totalCuotasParticipe;
      const valorCuota = constantsRef.current.valorCuota;
      const partialLimitCuotas = totalCuotas - 1;
      const partialLimitNet = partialLimitCuotas * valorCuota;

      const reachesPartialLimit = isForward
        ? toNum(watch('quotasAmount')) > partialLimitCuotas
        : toNum(watch('netAmount')) > partialLimitNet;

      if (reachesPartialLimit) {
        toast.warning('Para realizar un rescate parcial de cuotas, se debe mantener como saldo al menos 1 cuota dentro del fondo.');
        return;
      }
    }

    setLoader(true);
    try {
      if (isForward) {
        await calculateForward();
      } else {
        await calculateInverse();
      }
    } catch {
      toast.error("Error al realizar el cálculo");
    } finally {
      setLoader(false);
    }
  };

  // ── Reset ──────────────────────────────────────────────────────────
  // Mantiene: investmentFund, participant y quotaValue.
  // Resetea todo lo demás a los valores por defecto.
  const onReset = useCallback(() => {
    const FIELDS_TO_PRESERVE = new Set<keyof typeof DEFAULT_VALUES_REDEMPTION_CALCULATOR>([
      'investmentFund',
      'participant',
      'quotaValue',
    ]);
    Object.entries(DEFAULT_VALUES_REDEMPTION_CALCULATOR).forEach(([key, value]) => {
      if (FIELDS_TO_PRESERVE.has(key as keyof typeof DEFAULT_VALUES_REDEMPTION_CALCULATOR)) return;
      setValue(key as keyof typeof DEFAULT_VALUES_REDEMPTION_CALCULATOR, value);
    });
    setIsQuotasFocused(false);
    setQuotasExceeded(false);
    setNetAmountExceeded(false);
    setIsCalculated(false);
    lastCalculatedRef.current = null;
  }, [setValue]);

  return {
    control,
    handleSubmit: onSubmit,
    onReset,
    participantsList,
    isFetchingParticipants,
    investmentFundList,
    isFetchingInvesmentFundList,
    setSearchParticipant,
    isQuotasFocused,
    quotasExceeded,
    netAmountExceeded,
    onQuotasFocus,
    onQuotasBlur,
    onNetAmountBlur,
    maxQuotasAvailable,
    maxNetAmountAvailable,
    isCalculated,
    incomeTaxRate,
    constantsLoaded,
    isTotalOperation,
    quotasDisabled,
    netAmountDisabled,
    operationTypeDisabled,
    calculateDisabled,
    selectedFundCode,
  };
};
