import { useEffect, useRef } from "react";
import { useFormContext } from "react-hook-form";
import { toast } from "react-toastify";
import { useCronogramaCoril } from "modules/gestion-emisiones/hooks/features/useCronogramaCoril";
import { crearHuellaCronogramaCoril } from "modules/gestion-emisiones/utils/cronogramaCorilEdicion.utils";
import { obtenerSimboloMoneda } from "modules/gestion-emisiones/utils/emisiones.utils";
import type { ScheduleConfigContainerProps } from "../types/scheduleConfig.types";
import {
  calcularDiasPlazo,
  calcularTasaPeriodo,
  validarArchivoExcel,
  validarPlazoCronogramaCoril,
} from "../utils/scheduleConfig.utils";

type UseScheduleConfigParams = Pick<
  ScheduleConfigContainerProps,
  "isEdit" | "nemonico" | "initialData"
>;

export const useScheduleConfig = ({
  isEdit,
  nemonico,
  initialData,
}: UseScheduleConfigParams) => {
  const {
    formState: { errors, dirtyFields },
    watch,
    setValue,
    setError,
    clearErrors,
  } = useFormContext();
  const {
    isDownloading,
    isUploading,
    archivoNombre,
    errorExcel,
    descargarPlantilla: descargarPlantillaCoril,
    descargarPlantillaActual,
    subirPlantilla,
    limpiar,
  } = useCronogramaCoril();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const valores = watch();
  const tipoFechaPago = watch("tipoFechaPago");
  const tipoInstrumento = watch("tipoInstrumento");
  const tipoTasa = watch("tipoTasa");
  const tipoMoneda = watch("tipoMoneda");
  const sistemaAmortizacion = watch("sistemaAmortizacion");
  const cantidadValores = watch("cantidadValores");
  const valorNominal = watch("valorNominal");
  const totalEmision = watch("totalEmision");
  const porcentajeTasa = watch("porcentajeTasa");
  const cantidadPeriodos = watch("cantidadPeriodos");
  const periodicidadPago = watch("periodicidadPago");
  const precioColocacion = watch("precioColocacion");
  const emisor = watch("emisor");
  const fechaEmision = watch("fechaEmision");
  const tipoMonedaComision = watch("tipoMonedaComision");
  const comisionAdministracion = watch("comisionAdministracion");
  const usaComisionAdministrativa = watch("usaComisionAdministrativa");
  const periodoInicioInteres = watch("periodoInicioInteres");
  const cronogramaCorilHuella = watch("cronogramaCorilHuella");
  const cronogramaCoril = watch("cronogramaCoril");

  const esCoril = sistemaAmortizacion === "coril";
  const aplicaPrecioColocacion = ["D", "Q"].includes(tipoInstrumento);
  const huellaActual = crearHuellaCronogramaCoril(valores);
  const requiereNuevaPlantilla = Boolean(
    isEdit &&
    initialData &&
    esCoril &&
    huellaActual !== crearHuellaCronogramaCoril(initialData) &&
    cronogramaCorilHuella !== huellaActual,
  );

  useEffect(() => {
    if (!aplicaPrecioColocacion || esCoril) return;
    const tieneValorPropio =
      dirtyFields.precioColocacion &&
      precioColocacion !== "" &&
      precioColocacion != null;
    if (tieneValorPropio) return;

    const nominal = Number(totalEmision);
    const tasa = Number(porcentajeTasa);
    const periodos = Number(cantidadPeriodos);
    if (
      !nominal ||
      !tasa ||
      !periodos ||
      !tipoTasa ||
      !periodicidadPago ||
      nominal <= 0 ||
      tasa <= 0 ||
      periodos <= 0
    )
      return;

    const tasaPeriodo = calcularTasaPeriodo(
      tasa / 100,
      tipoTasa,
      periodicidadPago,
    );
    const precioSugerido =
      nominal / (1 + (Math.pow(1 + tasaPeriodo, periodos) - 1));
    setValue("precioColocacion", Number(precioSugerido.toFixed(2)), {
      shouldValidate: true,
    });
  }, [
    aplicaPrecioColocacion,
    esCoril,
    totalEmision,
    porcentajeTasa,
    tipoTasa,
    cantidadPeriodos,
    periodicidadPago,
    dirtyFields.precioColocacion,
    precioColocacion,
    setValue,
  ]);

  useEffect(() => {
    if (!aplicaPrecioColocacion || esCoril) {
      clearErrors("precioColocacion");
      return;
    }
    const precio = Number(precioColocacion);
    const nominal = Number(totalEmision);
    if (
      precioColocacion !== "" &&
      precioColocacion != null &&
      !isNaN(precio) &&
      !isNaN(nominal) &&
      nominal > 0 &&
      precio >= nominal
    ) {
      setError("precioColocacion", {
        type: "manual",
        message: "El precio de colocación debe ser menor al total de emisión",
      });
    } else {
      clearErrors("precioColocacion");
    }
  }, [
    precioColocacion,
    totalEmision,
    aplicaPrecioColocacion,
    esCoril,
    setError,
    clearErrors,
  ]);

  useEffect(() => {
    if (esCoril) {
      clearErrors("cantidadPeriodos");
      return;
    }
    const periodos = Number(cantidadPeriodos);
    if (!periodos || periodos <= 0 || !periodicidadPago) {
      clearErrors("cantidadPeriodos");
      return;
    }
    const plazoDias = calcularDiasPlazo(periodicidadPago, periodos);
    if (tipoInstrumento === "W" && plazoDias <= 360) {
      setError("cantidadPeriodos", {
        type: "manual",
        message:
          "Para Bono Titulizado, el plazo total debe ser mayor a 1 año (360 días).",
      });
    } else if (["Q", "D"].includes(tipoInstrumento) && plazoDias > 360) {
      setError("cantidadPeriodos", {
        type: "manual",
        message:
          "Para ICP y Bono de Descuento, el plazo total debe ser menor o igual a 1 año (360 días).",
      });
    } else {
      clearErrors("cantidadPeriodos");
    }
  }, [
    tipoInstrumento,
    periodicidadPago,
    cantidadPeriodos,
    esCoril,
    setError,
    clearErrors,
  ]);

  useEffect(() => {
    if (!esCoril) {
      setValue("cronogramaCoril", null);
      setValue("cronogramaCorilArchivoNombre", "");
      setValue("cronogramaCorilHuella", "");
    }
  }, [esCoril, setValue]);

  useEffect(() => {
    if (!esCoril || !cronogramaCorilHuella) return;
    if (cronogramaCorilHuella === huellaActual) return;
    setValue("cronogramaCoril", null);
    setValue("cronogramaCorilArchivoNombre", "");
    setValue("cronogramaCorilHuella", "");
    limpiar();
  }, [cronogramaCorilHuella, esCoril, huellaActual, setValue, limpiar]);

  const datosPlantilla = () => ({
    tipoMoneda,
    emisor,
    tipoInstrumento,
    cantidadValores: Number(cantidadValores),
    valorNominal: Number(valorNominal),
    totalEmision: Number(totalEmision),
    tipoTasa,
    porcentajeTasa: Number(porcentajeTasa),
    precioColocacion:
      precioColocacion !== "" && precioColocacion != null
        ? Number(precioColocacion)
        : null,
    fechaEmision: fechaEmision
      ? new Date(fechaEmision).toISOString().split("T")[0]
      : null,
    comision: usaComisionAdministrativa
      ? {
          tipoMoneda: tipoMonedaComision === "1" ? "soles" : "usd",
          monto: Number(comisionAdministracion),
        }
      : null,
    nuevaSerieEmisor: watch("nuevaSerieEmisor"),
    serieEmisor: watch("serieEmisor"),
    configuracionCronograma: {
      sistemaAmortizacion: "coril",
      tipoFechaPago: null,
      periodicidadPago: null,
      cantidadPeriodos: Number(cantidadPeriodos),
      diaFijo: null,
      periodoInicioInteres: Number(periodoInicioInteres) || 1,
    },
    cronogramaCoril: null,
  });

  const descargarPlantilla = () => {
    if (!Number(cantidadPeriodos) || Number(cantidadPeriodos) <= 0) {
      setError("cantidadPeriodos", {
        type: "manual",
        message:
          "Debes indicar la cantidad de cuotas antes de descargar la plantilla",
      });
      return;
    }
    clearErrors("cantidadPeriodos");
    descargarPlantillaCoril(datosPlantilla());
  };

  const seleccionarArchivo = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const archivo = event.target.files?.[0];
    if (!archivo) return;
    const errorArchivo = validarArchivoExcel(archivo);
    if (errorArchivo) {
      setError("cronogramaCoril", { type: "manual", message: errorArchivo });
      invalidarPlantilla();
      toast.error(errorArchivo, { position: "top-right" });
      event.target.value = "";
      return;
    }

    const filas = await subirPlantilla(archivo, Number(totalEmision));
    if (!filas) {
      invalidarPlantilla();
      setError("cronogramaCoril", {
        type: "manual",
        message: "No se pudo cargar el Excel. Corrígelo e intenta nuevamente.",
      });
      event.target.value = "";
      return;
    }

    const cuotasReales = filas.filter(
      (fila: any) => fila.numeroCuota > 0,
    ).length;
    const cuotasEsperadas = Number(cantidadPeriodos);
    if (cuotasReales !== cuotasEsperadas) {
      const mensaje = `La cantidad de cuotas del archivo (${cuotasReales}) no coincide con la cantidad de periodos indicada (${cuotasEsperadas}). Descarga la plantilla correcta e inténtalo de nuevo.`;
      setError("cronogramaCoril", { type: "manual", message: mensaje });
      invalidarPlantilla(true);
      toast.error(mensaje, { position: "top-right" });
      event.target.value = "";
      return;
    }

    const primeraCuotaConInteresInvalido = filas.find(
      (fila: any) =>
        Number(fila.numeroCuota) > 0 &&
        Number(fila.numeroCuota) < (Number(periodoInicioInteres) || 1) &&
        Number(fila.interes) !== 0,
    );
    if (primeraCuotaConInteresInvalido) {
      const mensaje = `La cuota ${primeraCuotaConInteresInvalido.numeroCuota} debe tener interés en 0.00 porque el cálculo inicia desde la cuota ${Number(periodoInicioInteres) || 1}.`;
      setError("cronogramaCoril", { type: "manual", message: mensaje });
      invalidarPlantilla(true);
      toast.error(mensaje, { position: "top-right" });
      event.target.value = "";
      return;
    }

    const errorPlazo = validarPlazoCronogramaCoril(
      tipoInstrumento,
      fechaEmision,
      filas,
    );
    if (errorPlazo) {
      setError("cronogramaCoril", { type: "manual", message: errorPlazo });
      invalidarPlantilla(true);
      toast.error(errorPlazo, { position: "top-right" });
      event.target.value = "";
      return;
    }

    clearErrors(["cronogramaCoril", "cantidadPeriodos"]);
    setValue("cronogramaCoril", filas, { shouldValidate: true });
    setValue("cronogramaCorilArchivoNombre", archivo.name);
    setValue("cronogramaCorilHuella", huellaActual);
    event.target.value = "";
  };

  function invalidarPlantilla(limpiarEstado = false) {
    setValue("cronogramaCoril", null);
    setValue("cronogramaCorilArchivoNombre", "");
    setValue("cronogramaCorilHuella", "");
    if (limpiarEstado) limpiar();
  }

  return {
    errors,
    tipoFechaPago,
    esCoril,
    aplicaPrecioColocacion,
    simboloMoneda: obtenerSimboloMoneda(tipoMoneda),
    cantidadPeriodos,
    requiereNuevaPlantilla,
    cronogramaCorilCuotas:
      cronogramaCoril?.filter((fila: any) => fila.numeroCuota > 0).length ?? 0,
    fileInputRef,
    isEdit: Boolean(isEdit),
    nemonico,
    descargarPlantilla,
    descargarPlantillaActual,
    seleccionarArchivo,
    isDownloading,
    isUploading,
    archivoNombre,
    errorExcel,
  };
};
