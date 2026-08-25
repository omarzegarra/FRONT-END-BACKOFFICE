"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useEmisionesPatrimonioQuery } from "modules/gestion-emisiones/hooks/queries/useEmisionesPatrimonioQuery";
import { useCuponesInversionistaQuery } from "modules/gestion-emisiones/hooks/queries/useCuponesInversionistaQuery";
import { useCuentasRetencionQuery } from "modules/gestion-emisiones/hooks/queries/useCuentasRetencionQuery";
import { useDeudaCuotasInversionistaQuery } from "modules/gestion-emisiones/hooks/queries/useDeudaCuotasInversionistaQuery";
import { useCronogramaVersionesQuery } from "modules/gestion-emisiones/hooks/queries/useCronogramaVersionesQuery";
import { useInversionesInversionistaQuery } from "modules/gestion-emisiones/hooks/queries/useInversionesInversionistaQuery";
import { useInversionistasPorNemonicoQuery } from "modules/gestion-emisiones/hooks/queries/useInversionistasPorNemonicoQuery";
import { usePatrimoniosQuery } from "modules/gestion-emisiones/hooks/queries/usePatrimoniosQuery";
import { useTasaRetencionQuery } from "modules/gestion-emisiones/hooks/queries/useTasaRetencionQuery";
import { useRegistrarPagoInversionistaMutation } from "modules/gestion-emisiones/hooks/mutations/useRegistrarPagoInversionistaMutation";
import { normalizarMoneda } from "../../utils/format.utils";
import type {
  DeudaCuotaInversionistaResponse,
  RegistrarPagoInversionistaRequest,
} from "../../types/patrimonioPosicion.types";

interface Params {
  codigoPatrimonio: string;
  nemonico: string;
  ccli01: string;
}

const dinero = (value: number) =>
  Math.round((value + Number.EPSILON) * 100) / 100;

type ComponentePago = "1" | "2" | "3";

const disponiblePorComponente = (
  cuota: DeudaCuotaInversionistaResponse,
  componente: ComponentePago,
) =>
  componente === "1"
    ? cuota.disponibleAmortizacion
    : componente === "2"
      ? cuota.disponibleInteres
      : cuota.disponibleTotal;

const retencionPendientePorComponente = (
  cuota: DeudaCuotaInversionistaResponse,
  componente: ComponentePago,
) =>
  componente === "1"
    ? cuota.saldoRetencionAmortizacion
    : componente === "2"
      ? cuota.saldoRetencionInteres
      : cuota.saldoRetencion;

export const useCuponInversionistaPage = ({
  codigoPatrimonio,
  nemonico,
  ccli01,
}: Params) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const usuario = useAuthStore((state) => state.user);
  const [cuentaInversionista, setCuentaInversionista] = useState("");
  const [cuentaRetencion, setCuentaRetencion] = useState("");
  const [cuotaSeleccionada, setCuotaSeleccionada] =
    useState<DeudaCuotaInversionistaResponse | null>(null);
  const [deudaTablaCongelada, setDeudaTablaCongelada] = useState<
    DeudaCuotaInversionistaResponse[]
  >([]);
  const [montoPago, setMontoPago] = useState<number | null>(null);
  const [componentePago, setComponentePago] = useState<ComponentePago>("1");
  const [soloRetencion, setSoloRetencion] = useState(false);
  const [procesandoPago, setProcesandoPago] = useState(false);
  const [versionSeleccionada, setVersionSeleccionada] = useState<number | null>(
    null,
  );
  const [pagina, setPagina] = useState(1);
  const [filasPorPagina, setFilasPorPagina] = useState(8);

  const { data: inversiones = [] } = useInversionesInversionistaQuery(
    ccli01,
    "1",
  );
  const { data: emisiones = [] } =
    useEmisionesPatrimonioQuery(codigoPatrimonio);
  const { data: inversionistasPorNemonico = [] } =
    useInversionistasPorNemonicoQuery(nemonico);
  const { data: patrimonios = [] } = usePatrimoniosQuery(codigoPatrimonio);
  const { data: versiones = [], isLoading: isLoadingVersiones } =
    useCronogramaVersionesQuery(nemonico);
  const {
    data: deudaCuotas = [],
    isLoading: isLoadingDeuda,
    refetch: refetchDeuda,
  } = useDeudaCuotasInversionistaQuery(ccli01, nemonico, versionSeleccionada);

  // Mientras el modal está abierto la tabla conserva una instantánea estable.
  // Las validaciones y refetch siguen usando `deudaCuotas`, que permanece actualizada.
  const deudaVisible = cuotaSeleccionada ? deudaTablaCongelada : deudaCuotas;

  useEffect(() => {
    if (versionSeleccionada != null || versiones.length === 0) return;
    setVersionSeleccionada(
      versiones.find((item) => item.estado === "VIGENTE")?.version ??
        versiones[versiones.length - 1].version,
    );
  }, [versionSeleccionada, versiones]);

  const versionesDisponibles = useMemo(
    () =>
      versiones.length > 0
        ? versiones
        : [
            {
              version: 0,
              serie: deudaCuotas[0]?.serieCronograma ?? "",
              estado: "VIGENTE" as const,
              fechaInicio: deudaCuotas[0]?.fechaCuota ?? "",
              fechaFin: deudaCuotas[deudaCuotas.length - 1]?.fechaCuota ?? "",
              cantidadCuotas: deudaCuotas.length,
            },
          ],
    [deudaCuotas, versiones],
  );
  const versionActiva =
    versionSeleccionada ??
    versionesDisponibles.find((item) => item.estado === "VIGENTE")?.version ??
    0;
  const versionActual = versionesDisponibles.find(
    (item) => item.version === versionActiva,
  );
  const totalPaginas = Math.max(
    1,
    Math.ceil(deudaVisible.length / filasPorPagina),
  );
  const cuotasPaginadas = useMemo(
    () =>
      deudaVisible.slice(
        (pagina - 1) * filasPorPagina,
        pagina * filasPorPagina,
      ),
    [deudaVisible, filasPorPagina, pagina],
  );

  useEffect(() => {
    setPagina(1);
  }, [versionActiva]);

  useEffect(() => {
    if (pagina > totalPaginas) setPagina(totalPaginas);
  }, [pagina, totalPaginas]);

  const nemonicoNorm = nemonico.trim().toUpperCase();
  const inversion = inversiones.find(
    (item) => item.nemonico.trim().toUpperCase() === nemonicoNorm,
  );
  const emision = emisiones.find(
    (item) => item.nemonico.trim().toUpperCase() === nemonicoNorm,
  );
  const monedaInversion = inversion?.moneda ?? emision?.moneda;
  const currency = normalizarMoneda(monedaInversion);
  const monedaApi = currency === "USD" ? "USD" : "SOL";

  const { data: cupones = [], isLoading: isLoadingCupones } =
    useCuponesInversionistaQuery(ccli01, monedaInversion);
  const { data: cuentasRetencion = [], isLoading: isLoadingRetencion } =
    useCuentasRetencionQuery(monedaApi);
  const { data: tasaBackend } = useTasaRetencionQuery(ccli01);

  const posicion = inversionistasPorNemonico.find(
    (item) => String(item.codCliente ?? "") === ccli01.trim(),
  );
  const valorNominal =
    Number(inversion?.valorNominal ?? 0) ||
    Number(posicion?.valorNominal ?? 0) ||
    0;
  const cantidadValores = Number(posicion?.cantidadValores ?? 0) || 0;
  const patrimonioNombre =
    patrimonios.find((item) => item.codsubg === codigoPatrimonio)?.label ??
    codigoPatrimonio;
  const inversionistaNombre = posicion?.nombreInversionista?.trim() || ccli01;
  const tasaEfectiva = Math.max(
    0,
    Number(tasaBackend?.tasa ?? deudaCuotas[0]?.tasaRetencion ?? 0),
  );
  const tipoInversionistaLabel = tasaBackend
    ? `${tasaBackend.codRetencion} · ${tasaBackend.descripcion ?? "Retención"} (${tasaEfectiva}%)`
    : "Consultando datos...";

  const accountOptions = cupones.map((item, index) => ({
    value: item.ncta01,
    cuenta: item.ncta01,
    banco: item.cbc301,
    moneda: monedaApi,
    key: `${item.ncta01}-${index}`,
  }));
  const retentionAccountOptions = cuentasRetencion.map((item, index) => ({
    value: item.cuenta,
    cuenta: item.cuenta,
    banco: item.codigoBanco,
    moneda: item.moneda,
    key: `${item.cuenta}-${index}`,
  }));
  const selectedAccount =
    cupones.find((item) => item.ncta01 === cuentaInversionista) ??
    cupones[0] ??
    null;
  const selectedRetentionAccount =
    cuentasRetencion.find((item) => item.cuenta === cuentaRetencion) ??
    cuentasRetencion[0] ??
    null;

  const primeraCuotaPagable = deudaVisible.find(
    (cuota) => !cuota.bloqueadaPorVersionAnterior && cuota.disponibleTotal > 0,
  );
  const versionPendienteAnterior =
    deudaVisible.find((cuota) => cuota.bloqueadaPorVersionAnterior)
      ?.versionPendienteAnterior ?? null;
  const valoresPendientesAprobacion = deudaVisible.some(
    (cuota) => cuota.valoresPendientesAprobacion,
  );
  const retencionDevengadaPendiente = (
    cuota: DeudaCuotaInversionistaResponse,
  ) =>
    dinero(
      Math.max(0, cuota.pagado * (tasaEfectiva / 100) - cuota.retencionPagada),
    );
  const cuotaConRetencionPendiente = deudaVisible.find(
    (cuota) => retencionDevengadaPendiente(cuota) > 0,
  );
  const componentesDisponibles = cuotaSeleccionada
    ? ([
        cuotaSeleccionada.disponibleAmortizacion > 0 && "1",
        cuotaSeleccionada.disponibleInteres > 0 && "2",
        cuotaSeleccionada.pagoCuponCompletoHabilitado && "3",
      ].filter(Boolean) as ComponentePago[])
    : [];
  const montoMaximo = cuotaSeleccionada
    ? disponiblePorComponente(cuotaSeleccionada, componentePago)
    : 0;
  const montoIngresado = montoPago ?? montoMaximo;
  const retencionPago = soloRetencion
    ? cuotaSeleccionada
      ? componentePago === "1"
        ? cuotaSeleccionada.saldoRetencionAmortizacion
        : componentePago === "2"
          ? cuotaSeleccionada.saldoRetencionInteres
          : cuotaSeleccionada.saldoRetencion
      : 0
    : dinero(montoIngresado * (tasaEfectiva / 100));
  const montoFinal = dinero(Math.max(0, montoIngresado - retencionPago));
  const pagoMutation = useRegistrarPagoInversionistaMutation();

  const onBack = () =>
    router.push(
      `/intranet/gestion-emisiones/patrimonios/${encodeURIComponent(codigoPatrimonio)}/${encodeURIComponent(nemonico)}/inversionistas`,
    );

  const abrirPago = (cuota: DeudaCuotaInversionistaResponse) => {
    setDeudaTablaCongelada(deudaCuotas);
    setSoloRetencion(false);
    const componente = cuota.pagoCuponCompletoHabilitado
      ? "3"
      : cuota.disponibleAmortizacion > 0
        ? "1"
        : "2";
    setComponentePago(componente);
    setMontoPago(
      componente === "1"
        ? cuota.disponibleAmortizacion
        : componente === "2"
          ? cuota.disponibleInteres
          : cuota.disponibleTotal,
    );
    setCuotaSeleccionada(cuota);
  };

  const abrirReintentoRetencion = (cuota: DeudaCuotaInversionistaResponse) => {
    setDeudaTablaCongelada(deudaCuotas);
    setSoloRetencion(true);
    setComponentePago(cuota.saldoRetencionAmortizacion > 0 ? "1" : "2");
    setMontoPago(null);
    setCuotaSeleccionada(cuota);
  };

  const cerrarModal = () => {
    setCuotaSeleccionada(null);
    setMontoPago(null);
  };

  const buildPayload = (
    tipoPago: "CUPON" | "RETENCION",
    monto: number,
    cuota: DeudaCuotaInversionistaResponse,
  ): RegistrarPagoInversionistaRequest | null => {
    const cuentaDestino =
      tipoPago === "CUPON" ? selectedAccount : selectedRetentionAccount;
    if (!cuentaDestino) return null;
    return {
      codigoPatrimonio,
      numeroEmision: inversion?.numeroEmision,
      nroCuota: cuota.nroCuota,
      versionCronograma: cuota.versionCronograma,
      serieCronograma: cuota.serieCronograma,
      nemonico,
      codCliente: ccli01,
      tipoPago,
      componentePago,
      moneda: monedaApi,
      codigoBanco:
        tipoPago === "CUPON"
          ? selectedAccount?.cbc301
          : selectedRetentionAccount?.codigoBanco,
      cuenta:
        tipoPago === "CUPON"
          ? (selectedAccount?.ncta01 ?? "")
          : (selectedRetentionAccount?.cuenta ?? ""),
      tipoCuenta:
        tipoPago === "RETENCION"
          ? selectedRetentionAccount?.tipoCuenta
          : undefined,
      cantidadValores,
      valorNominal,
      tasaRetencion: tasaEfectiva,
      montoRetencion: tipoPago === "CUPON" ? retencionPago : monto,
      montoPago: monto,
      montoTotal:
        tipoPago === "CUPON"
          ? disponiblePorComponente(cuota, componentePago)
          : retencionPendientePorComponente(cuota, componentePago),
      codRetencion: tasaBackend?.codRetencion,
      descripcionRetencion: tasaBackend?.descripcion ?? undefined,
      usuario: usuario || "backoffice",
      fechaPago: new Date().toISOString().split("T")[0],
    };
  };

  const refrescar = async () => {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["deudaCuotasInversionista"] }),
      queryClient.invalidateQueries({ queryKey: ["estadoPago"] }),
    ]);
  };

  const registrarRetencion = async (
    cuota: DeudaCuotaInversionistaResponse,
    monto: number,
  ) => {
    if (monto <= 0) return;
    const payload = buildPayload("RETENCION", monto, cuota);
    if (!payload)
      throw new Error("Seleccione la cuenta de la Sociedad Titulizadora.");
    await pagoMutation.mutateAsync(payload);
  };

  const onConfirmPago = async () => {
    if (
      procesandoPago ||
      !cuotaSeleccionada ||
      (tasaEfectiva > 0 && !selectedRetentionAccount)
    ) {
      return;
    }
    setProcesandoPago(true);
    try {
      if (soloRetencion) {
        try {
          const deudaActual = (await refetchDeuda()).data ?? [];
          const cuotaActual = deudaActual.find(
            (cuota) =>
              cuota.nroCuota === cuotaSeleccionada.nroCuota &&
              cuota.serieCronograma === cuotaSeleccionada.serieCronograma,
          );
          if (!cuotaActual) {
            throw new Error("La cuota ya no se encuentra disponible.");
          }
          await registrarRetencion(
            cuotaActual,
            retencionPendientePorComponente(cuotaActual, componentePago),
          );
          cerrarModal();
          await refrescar();
          toast.success("Retención registrada correctamente.");
        } catch (_error) {
          toast.error("No se pudo completar la retención pendiente.");
        }
        return;
      }

      const deudaActual = (await refetchDeuda()).data ?? [];
      const cuotaActual = deudaActual.find(
        (cuota) =>
          cuota.nroCuota === cuotaSeleccionada.nroCuota &&
          cuota.serieCronograma === cuotaSeleccionada.serieCronograma,
      );
      const primeraActual = deudaActual.find(
        (cuota) =>
          !cuota.bloqueadaPorVersionAnterior && cuota.disponibleTotal > 0,
      );
      if (
        !cuotaActual ||
        !primeraActual ||
        primeraActual.nroCuota !== cuotaActual.nroCuota ||
        primeraActual.serieCronograma !== cuotaActual.serieCronograma
      ) {
        cerrarModal();
        toast.info(
          "Las cuotas fueron actualizadas. Revise la primera cuota disponible.",
        );
        return;
      }

      const maximoActual = disponiblePorComponente(cuotaActual, componentePago);
      if (montoIngresado <= 0 || montoIngresado > maximoActual) {
        setCuotaSeleccionada(cuotaActual);
        setMontoPago(maximoActual);
        toast.info(
          "El importe disponible cambió. Revíselo antes de confirmar.",
        );
        return;
      }

      const payloadCupon = buildPayload(
        "CUPON",
        dinero(montoIngresado),
        cuotaActual,
      );
      if (!payloadCupon) return;
      try {
        await pagoMutation.mutateAsync(payloadCupon);
      } catch (_error) {
        return;
      }

      try {
        const deudaDespuesDelCupon = (await refetchDeuda()).data ?? [];
        const cuotaDespuesDelCupon = deudaDespuesDelCupon.find(
          (cuota) =>
            cuota.nroCuota === cuotaActual.nroCuota &&
            cuota.serieCronograma === cuotaActual.serieCronograma,
        );
        if (!cuotaDespuesDelCupon) {
          throw new Error("No se pudo actualizar la cuota pagada.");
        }
        await registrarRetencion(
          cuotaDespuesDelCupon,
          retencionPendientePorComponente(cuotaDespuesDelCupon, componentePago),
        );
        cerrarModal();
        await refrescar();
        toast.success("Cupón y retención registrados correctamente.");
      } catch (_error) {
        setSoloRetencion(true);
        await refrescar();
        toast.error(
          "El cupón quedó registrado, pero la retención no. Puede reintentarla sin duplicar el cupón.",
          { autoClose: 6000 },
        );
      }
    } catch (error: any) {
      toast.error(
        error?.message ??
          "No se pudo actualizar la información de la cuota. Inténtelo nuevamente.",
      );
    } finally {
      setProcesandoPago(false);
    }
  };

  return {
    codigoPatrimonio,
    nemonico,
    ccli01,
    deudaCuotas: deudaVisible,
    cuotasPaginadas,
    pagina,
    filasPorPagina,
    setPagina,
    setFilasPorPagina: (value: number) => {
      setFilasPorPagina(value);
      setPagina(1);
    },
    versiones: versionesDisponibles,
    versionSeleccionada: versionActiva,
    setVersionSeleccionada,
    versionActual,
    versionPendienteAnterior,
    valoresPendientesAprobacion,
    isLoading: isLoadingCupones || isLoadingVersiones,
    isTableLoading: isLoadingDeuda && deudaVisible.length === 0,
    isLoadingRetencion,
    patrimonioNombre,
    inversionistaNombre,
    tipoInversionistaLabel,
    currency,
    tasaEfectiva,
    accountOptions,
    retentionAccountOptions,
    cuentaInversionista: cuentaInversionista || selectedAccount?.ncta01 || "",
    setCuentaInversionista,
    cuentaRetencion: cuentaRetencion || selectedRetentionAccount?.cuenta || "",
    setCuentaRetencion,
    selectedAccount,
    selectedRetentionAccount,
    primeraCuotaPagable,
    cuotaConRetencionPendiente,
    retencionDevengadaPendiente,
    cuotaSeleccionada,
    montoPago,
    setMontoPago,
    montoIngresado,
    montoMaximo,
    componentePago,
    setComponentePago: (componente: ComponentePago) => {
      setComponentePago(componente);
      if (!cuotaSeleccionada) return;
      setMontoPago(
        componente === "1"
          ? cuotaSeleccionada.disponibleAmortizacion
          : componente === "2"
            ? cuotaSeleccionada.disponibleInteres
            : cuotaSeleccionada.disponibleTotal,
      );
    },
    componentesDisponibles,
    retencionPago,
    montoFinal,
    soloRetencion,
    isSubmitting: procesandoPago || pagoMutation.isPending,
    abrirPago,
    abrirReintentoRetencion,
    cerrarModal,
    onConfirmPago,
    onBack,
  };
};
