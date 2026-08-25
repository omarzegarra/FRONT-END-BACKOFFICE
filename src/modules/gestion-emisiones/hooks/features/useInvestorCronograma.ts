import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { useEmisionDetalleQuery } from "modules/gestion-emisiones/hooks/queries/useEmisionDetalleQuery";
import { useCronogramaConsolidadoQuery } from "modules/gestion-emisiones/hooks/queries/useCronogramaConsolidadoQuery";
import { useCronogramaHistoricoQuery } from "modules/gestion-emisiones/hooks/queries/useCronogramaHistoricoQuery";
import { useRegistrarPagoMutation } from "modules/gestion-emisiones/hooks/mutations/useRegistrarPagoMutation";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import {
  adaptCronogramaConsolidado,
  aplicarParticipacionInversionista,
} from "modules/gestion-emisiones/adapters/cronograma.adapter";
import { useCronogramaVersionesQuery } from "modules/gestion-emisiones/hooks/queries/useCronogramaVersionesQuery";
import { useInversionistasPorNemonicoQuery } from "modules/gestion-emisiones/hooks/queries/useInversionistasPorNemonicoQuery";

type CronogramaPeriod = ReturnType<typeof adaptCronogramaConsolidado>[number];

const estaPagadaParaInversionista = (periodo: CronogramaPeriod) =>
  periodo.raw.estado === "PAGADO" ||
  periodo.raw.estadoTotal === "PAGADO" ||
  periodo.raw.estadoPago?.trim().toUpperCase() === "P";

const aplicarEstadoInversionista = (periodos: CronogramaPeriod[]) =>
  periodos.map((periodo) => ({
    ...periodo,
    estado: estaPagadaParaInversionista(periodo) ? "Pagado" : "Pendiente",
  }));

export const useInvestorCronograma = (investorId: string, mnemonic: string) => {
  const router = useRouter();
  const usuario = useAuthStore((state) => state.user);

  const { data: emisionDetalle, isLoading: isLoadingEmision } =
    useEmisionDetalleQuery(mnemonic);

  const moneda = emisionDetalle?.moneda ?? "SOL";
  const monedaComision = emisionDetalle?.comisionMoneda ?? moneda;
  const esReprogramado = emisionDetalle?.flagReprogramado === "1";

  const { data: periodsConsolidado = [], isLoading: isLoadingCronograma } =
    useCronogramaConsolidadoQuery(mnemonic, moneda, monedaComision);

  const { data: historicoRaw = [], isLoading: isLoadingHistorico } =
    useCronogramaHistoricoQuery(mnemonic);
  const { data: versiones = [], isLoading: isLoadingVersiones } =
    useCronogramaVersionesQuery(mnemonic);
  const { data: posiciones = [], isLoading: isLoadingPosicion } =
    useInversionistasPorNemonicoQuery(mnemonic);

  const posicionInversionista = posiciones.find(
    (item) => String(item.codCliente ?? "").trim() === investorId.trim(),
  );
  const valoresInversionista = Number(
    posicionInversionista?.cantidadValores ?? 0,
  );
  const valoresEmision = Number(emisionDetalle?.cantidadValores ?? 0);
  const participacion =
    valoresEmision > 0 &&
    valoresInversionista > 0 &&
    valoresInversionista <= valoresEmision
      ? valoresInversionista / valoresEmision
      : 0;

  const registrarPago = useRegistrarPagoMutation(mnemonic);

  const periods = useMemo(
    () =>
      aplicarEstadoInversionista(
        aplicarParticipacionInversionista(
          periodsConsolidado,
          participacion,
          moneda,
        ),
      ),
    [moneda, participacion, periodsConsolidado],
  );

  const periodsOriginal = useMemo(() => {
    if (!esReprogramado || !historicoRaw?.length) return null;
    return aplicarEstadoInversionista(
      aplicarParticipacionInversionista(
        adaptCronogramaConsolidado(historicoRaw, moneda, monedaComision),
        participacion,
        moneda,
      ),
    );
  }, [esReprogramado, historicoRaw, moneda, monedaComision, participacion]);

  const emision = emisionDetalle
    ? {
        nemonico: emisionDetalle.nemonico,
        moneda: emisionDetalle.moneda,
        cantidadValores: emisionDetalle.cantidadValores,
        fechaEmision: emisionDetalle.fechaEmision,
        fechaVencimiento: emisionDetalle.fechaVencimiento,
        estado: emisionDetalle.estado,
        flagReprogramado: emisionDetalle.flagReprogramado,
      }
    : null;

  const handleRegisterPayment = async (payload: any): Promise<boolean> => {
    try {
      const response = await registrarPago.mutateAsync(payload);
      if (!response.success) {
        toast.error(response.message || "No se pudo registrar el pago", {
          position: "top-right",
        });
        return false;
      }
      toast.success("Pago realizado correctamente", { position: "top-right" });
      return true;
    } catch (error: any) {
      const message = error?.message ?? "Ocurrió un error al registrar el pago";
      toast.error(message, { position: "top-right" });
      return false;
    }
  };

  const handleBack = () => {
    router.push(`/intranet/gestion-emisiones/inversionista/${investorId}`);
  };

  return {
    emision,
    periods,
    periodsOriginal,
    versiones,
    isLoading:
      isLoadingEmision ||
      isLoadingCronograma ||
      isLoadingHistorico ||
      isLoadingVersiones ||
      isLoadingPosicion,
    participacionValida: participacion > 0,
    cantidadValoresInversionista: valoresInversionista,
    isRegisteringPago: registrarPago.isPending,
    handleRegisterPayment,
    usuario,
    moneda,
    monedaComision,
    handleBack,
  };
};
