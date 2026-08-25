import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { useEmisionDetalleQuery } from "modules/gestion-emisiones/hooks/queries/useEmisionDetalleQuery";
import { useCronogramaConsolidadoQuery } from "modules/gestion-emisiones/hooks/queries/useCronogramaConsolidadoQuery";
import { useRegistrarPagoMutation } from "modules/gestion-emisiones/hooks/mutations/useRegistrarPagoMutation";

export const useCronogramaDashboard = (
  patrimonioSlug: string,
  emisionId: string,
) => {
  const router = useRouter();
  const { data: emisionDetalle, isLoading: isLoadingEmision } =
    useEmisionDetalleQuery(emisionId);
  const moneda = emisionDetalle?.moneda ?? "SOL";
  const monedaComision = emisionDetalle?.comisionMoneda ?? moneda;
  const comisionAdministrativa = Number(
    emisionDetalle?.comi08 ??
      emisionDetalle?.COMI08 ??
      emisionDetalle?.cOMI08 ??
      emisionDetalle?.comisionAdmin ??
      emisionDetalle?.comision ??
      0,
  );
  const { data: periods = [], isLoading: isLoadingCronograma } =
    useCronogramaConsolidadoQuery(emisionId, moneda, monedaComision);
  const tieneComisionAdministrativa =
    comisionAdministrativa > 0 ||
    periods.some((period) => Number(period.raw?.totalComision ?? 0) > 0);

  const registrarPago = useRegistrarPagoMutation(emisionId);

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
    router.push(`/intranet/gestion-emisiones/emisiones/${patrimonioSlug}`);
  };

  const emision = emisionDetalle
    ? {
        emision: emisionDetalle.nemonico,
        moneda: emisionDetalle.moneda,
        valores: emisionDetalle.cantidadValores,
        fechaEmision: emisionDetalle.fechaEmision,
        fechaVcto: emisionDetalle.fechaVencimiento,
        estado: emisionDetalle.estado,
        flagReprogramado: emisionDetalle.flagReprogramado,
      }
    : null;

  return {
    emision,
    periods,
    isLoading: isLoadingEmision || isLoadingCronograma,
    isRegisteringPago: registrarPago.isPending,
    handleBack,
    handleRegisterPayment,
    moneda,
    monedaComision,
    tieneComisionAdministrativa,
  };
};
