import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useCronogramaCoril } from "modules/gestion-emisiones/hooks/features/useCronogramaCoril";
import { useConfigOriginalQuery } from "modules/gestion-emisiones/hooks/queries/useConfigOriginalQuery";
import {
  normalizarFecha,
  obtenerFechaEmisionOriginal,
  obtenerFechaMinimaReprogramacion,
  SISTEMAS_AMORTIZACION,
  validarCronogramaCorilReprogramado,
  validarFechaInicioReprogramacion,
} from "../utils/reprogramacion.utils";
import type {
  FilaCronogramaCoril,
  FormReprogramacion,
  ReprogramarCronogramaProps,
  ReprogramarPayload,
} from "../types/reprogramacion.types";

const VALORES_INICIALES: FormReprogramacion = {
  nuevaFechaInicio: "",
  tipoFechaPago: "",
  diaFijo: "",
  periodicidadPago: "",
  cantidadPeriodos: "",
  periodoInicioInteres: "1",
};

const esMonedaDolar = (valor: unknown) =>
  ["2", "USD", "usd", "Dólares", "Dolares", "dolares"].includes(
    String(valor ?? ""),
  );

export const useReprogramarCronograma = ({
  open,
  onConfirm,
  saldoInfo,
  totales,
  isSaldoLoading = false,
  isSubmitting = false,
  nemonico,
  emisionData,
}: ReprogramarCronogramaProps) => {
  const configuracionOriginalQuery = useConfigOriginalQuery(nemonico);
  const fechaEmisionOriginal = useMemo(
    () => obtenerFechaEmisionOriginal(configuracionOriginalQuery.data),
    [configuracionOriginalQuery.data],
  );
  const monedaCodigo =
    emisionData?.moneda ?? emisionData?.detalle?.moneda ?? "1";
  const monedaComision =
    emisionData?.comisionMoneda ??
    emisionData?.COMIMON08 ??
    emisionData?.comimon08 ??
    emisionData?.tipoMonedaComision ??
    emisionData?.monedaComision ??
    emisionData?.detalle?.comisionMoneda ??
    emisionData?.detalle?.COMIMON08;
  const simboloAmortizacion = esMonedaDolar(monedaCodigo) ? "$" : "S/";
  const simboloComision = monedaComision
    ? esMonedaDolar(monedaComision)
      ? "$"
      : "S/"
    : simboloAmortizacion;
  const codigoSistema = String(
    emisionData?.SIST08 ?? emisionData?.sIST08 ?? emisionData?.sist08 ?? "",
  ).toUpperCase();
  const esCoril = codigoSistema === "CO" || codigoSistema === "CORIL";
  const totalEmision =
    totales?.saldoCapital ??
    emisionData?.totalEmision ??
    (emisionData?.cantidadValores && emisionData?.valorNominal
      ? Number(emisionData.cantidadValores) * Number(emisionData.valorNominal)
      : 0);
  const precioColocacion =
    emisionData?.PRECIOCOL ?? emisionData?.pRECIOCOL ?? emisionData?.preciocol;
  const comisionPorCuota = Number(
    emisionData?.comi08 ??
      emisionData?.COMI08 ??
      emisionData?.cOMI08 ??
      emisionData?.comisionAdmin ??
      emisionData?.comision ??
      emisionData?.detalle?.comi08 ??
      emisionData?.detalle?.COMI08 ??
      0,
  );
  const fileInputRef = useRef<HTMLInputElement>(null);
  const submitEnCursoRef = useRef(false);
  const modalInicializadoRef = useRef(false);
  const configuracionPlantillaCargadaRef = useRef("");
  const { control, handleSubmit, reset, setValue, watch } =
    useForm<FormReprogramacion>({
      defaultValues: VALORES_INICIALES,
    });
  const tipoFechaPago = watch("tipoFechaPago");
  const cantidadPeriodos = watch("cantidadPeriodos");
  const periodoInicioInteres = watch("periodoInicioInteres");
  const fechaInicio = watch("nuevaFechaInicio");
  const [cronogramaCoril, setCronogramaCoril] =
    useState<FilaCronogramaCoril[]>();
  const [archivoNombre, setArchivoNombre] = useState("");
  const [cronogramaCorilError, setCronogramaCorilError] = useState("");
  const [formError, setFormError] = useState("");
  const coril = useCronogramaCoril();
  const ultimaFechaPago = useMemo(
    () =>
      normalizarFecha(
        totales?.ultimaFechaPago ??
          saldoInfo?.fechaUltimaCuotaConPago ??
          saldoInfo?.ultimaFechaPago,
      ),
    [
      totales?.ultimaFechaPago,
      saldoInfo?.fechaUltimaCuotaConPago,
      saldoInfo?.ultimaFechaPago,
    ],
  );
  const fechaInicioCronogramaVigente =
    saldoInfo?.fechaInicioCronogramaVigente ??
    emisionData?.fechaEmision ??
    emisionData?.detalle?.fechaEmision;
  const fechaMinima = useMemo(() => {
    const fecha = obtenerFechaMinimaReprogramacion({
      ultimaFechaPago,
      fechaInicioCronogramaVigente,
    });
    if (!fecha) return undefined;
    return [
      fecha.getUTCFullYear(),
      String(fecha.getUTCMonth() + 1).padStart(2, "0"),
      String(fecha.getUTCDate()).padStart(2, "0"),
    ].join("-");
  }, [fechaInicioCronogramaVigente, ultimaFechaPago]);

  const validarFechaInicio = (valor: string) =>
    validarFechaInicioReprogramacion({
      fechaInicio: valor,
      ultimaFechaPago,
      fechaInicioCronogramaVigente,
    });
  const fechaInicioError = fechaInicio ? validarFechaInicio(fechaInicio) : "";
  const obtenerPeriodoInicioInteresError = (
    periodoValor: string,
    cantidadValor: string,
  ) => {
    const periodo = Number(periodoValor);
    const cantidad = Number(cantidadValor);
    if (!Number.isInteger(periodo) || periodo < 1) {
      return "Indica una cuota de inicio de interés mayor o igual a 1.";
    }
    if (Number.isInteger(cantidad) && cantidad > 0 && periodo > cantidad) {
      return "La cuota de inicio de interés no puede superar la cantidad de cuotas.";
    }
    return "";
  };
  const obtenerCantidadPeriodosError = (valor: string) => {
    const cantidad = Number(valor);
    if (!valor || !Number.isInteger(cantidad) || cantidad < 1) {
      return "Indica una cantidad de cuotas mayor o igual a 1.";
    }
    return "";
  };
  const cantidadPeriodosError = cantidadPeriodos
    ? obtenerCantidadPeriodosError(cantidadPeriodos)
    : "";
  const periodoInicioInteresError = obtenerPeriodoInicioInteresError(
    periodoInicioInteres,
    cantidadPeriodos,
  );

  useEffect(() => {
    if (!open) {
      modalInicializadoRef.current = false;
      return;
    }
    if (modalInicializadoRef.current) return;
    modalInicializadoRef.current = true;
    reset(VALORES_INICIALES);
    setCronogramaCoril(undefined);
    configuracionPlantillaCargadaRef.current = "";
    setArchivoNombre("");
    setCronogramaCorilError("");
    setFormError("");
  }, [open, reset]);

  useEffect(() => {
    if (!open || !fechaMinima) return;
    const fechaActual = normalizarFecha(fechaInicio);
    const fechaMinimaNormalizada = normalizarFecha(fechaMinima);
    if (
      fechaActual &&
      fechaMinimaNormalizada &&
      fechaActual.getTime() >= fechaMinimaNormalizada.getTime()
    ) {
      return;
    }
    setValue("nuevaFechaInicio", fechaMinima, {
      shouldDirty: false,
      shouldValidate: true,
    });
  }, [fechaInicio, fechaMinima, open, setValue]);

  useEffect(() => {
    if (!fechaInicioError) {
      setFormError((actual) =>
        actual.startsWith("La fecha") ||
        actual.startsWith("Selecciona una fecha")
          ? ""
          : actual,
      );
    }
  }, [fechaInicioError]);

  useEffect(() => {
    if (!periodoInicioInteresError) {
      setFormError((actual) =>
        actual.includes("cuota de inicio de interés") ||
        actual.includes("cantidad de cuotas")
          ? ""
          : actual,
      );
    }
  }, [periodoInicioInteresError]);

  useEffect(() => {
    if (!esCoril || !cronogramaCoril?.length) return;
    const cuotaCero = cronogramaCoril.find(
      (fila) => Number(fila.numeroCuota) === 0,
    );
    const fechaPlantilla = normalizarFecha(cuotaCero?.fechaPago);
    const fechaFormulario = normalizarFecha(fechaInicio);
    if (
      !fechaFormulario ||
      !fechaPlantilla ||
      fechaFormulario.getTime() !== fechaPlantilla.getTime()
    ) {
      setCronogramaCoril(undefined);
      setArchivoNombre("");
      setCronogramaCorilError(
        "La fecha de emisión cambió. Descarga y carga una nueva plantilla CORIL.",
      );
    }
  }, [cronogramaCoril, esCoril, fechaInicio]);

  useEffect(() => {
    if (!esCoril || !cronogramaCoril?.length) return;
    const configuracionActual = `${Number(cantidadPeriodos)}|${Number(periodoInicioInteres)}`;
    if (
      configuracionPlantillaCargadaRef.current &&
      configuracionPlantillaCargadaRef.current !== configuracionActual
    ) {
      configuracionPlantillaCargadaRef.current = "";
      setCronogramaCoril(undefined);
      setArchivoNombre("");
      setCronogramaCorilError(
        "La cantidad de cuotas o la cuota de inicio de interés cambió. Descarga y carga una nueva plantilla CORIL.",
      );
    }
  }, [cantidadPeriodos, cronogramaCoril, esCoril, periodoInicioInteres]);

  const validarArchivo = (archivo: File) =>
    !archivo.name.toLowerCase().endsWith(".xlsx")
      ? "Selecciona un archivo Excel con extensión .xlsx."
      : archivo.size === 0
        ? "El archivo Excel está vacío. Descarga nuevamente la plantilla e inténtalo otra vez."
        : archivo.size > 5 * 1024 * 1024
          ? "El archivo Excel supera el tamaño máximo permitido de 5 MB."
          : null;

  const datosPlantilla = () => ({
    tipoMoneda: monedaCodigo,
    emisor: nemonico.substring(5, 9),
    tipoInstrumento: emisionData?.siglaInstrumento || "W",
    cantidadValores: Number(emisionData?.cantidadValores ?? 1),
    valorNominal: Number(emisionData?.valorNominal ?? 1),
    totalEmision: Number(saldoInfo?.saldoObligacionPendiente ?? totalEmision),
    tipoTasa: "TEA",
    porcentajeTasa: Number(emisionData?.tasa ?? 0),
    precioColocacion: precioColocacion ? Number(precioColocacion) : null,
    fechaEmision: fechaInicio || null,
    comision: {
      tipoMoneda: monedaCodigo === "2" ? "usd" : "soles",
      monto: comisionPorCuota,
    },
    nuevaSerieEmisor: 1,
    serieEmisor: "",
    configuracionCronograma: {
      sistemaAmortizacion: "coril",
      tipoFechaPago: null,
      periodicidadPago: null,
      cantidadPeriodos: Number(cantidadPeriodos) || 0,
      periodoInicioInteres: Number(periodoInicioInteres) || 1,
      diaFijo: null,
    },
    cronogramaCoril: null,
  });

  const descargarPlantillaCoril = () => {
    if (!Number(cantidadPeriodos) || Number(cantidadPeriodos) <= 0) {
      setFormError(
        "Indica la cantidad de cuotas antes de descargar la plantilla.",
      );
      return;
    }
    const errorPeriodo = obtenerPeriodoInicioInteresError(
      periodoInicioInteres,
      cantidadPeriodos,
    );
    if (errorPeriodo) return setFormError(errorPeriodo);
    const errorFecha = validarFechaInicio(fechaInicio);
    if (errorFecha) return setFormError(errorFecha);
    setFormError("");
    coril.descargarPlantilla(datosPlantilla());
  };

  const seleccionarArchivo = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const archivo = event.target.files?.[0];
    if (!archivo) return;
    const errorCantidad =
      !Number.isInteger(Number(cantidadPeriodos)) ||
      Number(cantidadPeriodos) <= 0
        ? "Indica la cantidad de cuotas antes de subir la plantilla."
        : "";
    const error =
      validarFechaInicio(fechaInicio) ||
      errorCantidad ||
      obtenerPeriodoInicioInteresError(
        periodoInicioInteres,
        cantidadPeriodos,
      ) ||
      validarArchivo(archivo);
    if (error) {
      setCronogramaCoril(undefined);
      setArchivoNombre("");
      setCronogramaCorilError(error);
      toast.error(error, { position: "top-right" });
      event.target.value = "";
      return;
    }
    const filas = await coril.subirPlantilla(
      archivo,
      Number(saldoInfo?.saldoObligacionPendiente ?? totalEmision),
    );
    const validacion =
      filas &&
      validarCronogramaCorilReprogramado({
        filas,
        cantidadEsperada: Number(cantidadPeriodos),
        fechaInicio,
        fechaEmisionOriginal,
        periodoInicioInteres: Number(periodoInicioInteres),
        tipoInstrumento: String(
          emisionData?.siglaInstrumento || "W",
        ).toUpperCase(),
      });
    if (!filas || validacion) {
      const mensaje = validacion ?? "No se pudo leer la plantilla CORIL.";
      setCronogramaCoril(undefined);
      setArchivoNombre("");
      setCronogramaCorilError(mensaje);
      if (validacion) toast.error(mensaje, { position: "top-right" });
    } else {
      configuracionPlantillaCargadaRef.current = `${Number(cantidadPeriodos)}|${Number(periodoInicioInteres)}`;
      setCronogramaCoril(filas);
      setArchivoNombre(archivo.name);
      setCronogramaCorilError("");
    }
    event.target.value = "";
  };

  const confirmar = async (data: FormReprogramacion) => {
    if (submitEnCursoRef.current || isSubmitting) return;
    const errorFecha = validarFechaInicio(data.nuevaFechaInicio);
    if (errorFecha) return setFormError(errorFecha);
    const errorCantidad = obtenerCantidadPeriodosError(data.cantidadPeriodos);
    if (errorCantidad) return setFormError(errorCantidad);
    const errorPeriodo = obtenerPeriodoInicioInteresError(
      data.periodoInicioInteres,
      data.cantidadPeriodos,
    );
    if (errorPeriodo) return setFormError(errorPeriodo);
    if (esCoril && !cronogramaCoril?.length) {
      setCronogramaCorilError(
        "Debes subir la plantilla CORIL con las cuotas del nuevo cronograma.",
      );
      return;
    }
    if (esCoril) {
      const errorCoril = validarCronogramaCorilReprogramado({
        filas: cronogramaCoril ?? [],
        cantidadEsperada: Number(data.cantidadPeriodos),
        fechaInicio: data.nuevaFechaInicio,
        fechaEmisionOriginal,
        periodoInicioInteres: Number(data.periodoInicioInteres),
        tipoInstrumento: String(
          emisionData?.siglaInstrumento || "W",
        ).toUpperCase(),
      });
      if (errorCoril) {
        setCronogramaCorilError(errorCoril);
        toast.error(errorCoril, { position: "top-right" });
        return;
      }
    }
    const payload: ReprogramarPayload = {
      nuevaFechaInicio: data.nuevaFechaInicio,
      tipoInstrumento: emisionData?.siglaInstrumento || "W",
      sistemaAmortizacion: SISTEMAS_AMORTIZACION[codigoSistema] || "frances",
      periodicidadPago: esCoril ? undefined : data.periodicidadPago,
      cantidadPeriodos: Number(data.cantidadPeriodos),
      periodoInicioInteres: Number(data.periodoInicioInteres),
      tasaTea: emisionData?.tasa ? Number(emisionData.tasa) : undefined,
      tipoTasa: String(emisionData?.tipoTasa ?? 1),
      tipoFechaPago: esCoril ? undefined : data.tipoFechaPago,
      diaFijo:
        !esCoril && data.tipoFechaPago === "fijo"
          ? data.diaFijo || undefined
          : undefined,
      precioColocacion: precioColocacion ? Number(precioColocacion) : undefined,
      cronogramaCoril: esCoril ? cronogramaCoril : undefined,
      cronogramaCorilArchivoNombre: esCoril
        ? archivoNombre || undefined
        : undefined,
    };
    submitEnCursoRef.current = true;
    try {
      await onConfirm(payload);
    } finally {
      submitEnCursoRef.current = false;
    }
  };

  return {
    control,
    handleSubmit,
    confirmar,
    esCoril,
    fechaMinima,
    fechaInicioError,
    tipoFechaPago,
    cantidadPeriodos,
    cantidadPeriodosError,
    periodoInicioInteres,
    periodoInicioInteresError,
    archivoNombre,
    cronogramaCoril,
    formError,
    cronogramaCorilError,
    fileInputRef,
    seleccionarArchivo,
    descargarPlantillaCoril,
    isDownloading: coril.isDownloading,
    isUploading: coril.isUploading,
    isConfiguracionOriginalLoading: configuracionOriginalQuery.isLoading,
    errorExcel: coril.errorExcel,
    simboloAmortizacion,
    simboloComision,
  };
};
