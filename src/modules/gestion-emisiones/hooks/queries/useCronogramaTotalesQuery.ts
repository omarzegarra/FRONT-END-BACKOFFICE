import { useQuery } from "@tanstack/react-query";
import { getCronogramaConsolidado } from "modules/gestion-emisiones/services/cronograma.service";

export interface TotalesObligacion {
  totalAmortizacionOriginal: number;
  totalComisionOriginal: number;
  totalObligacion: number;
  pagadoHastaElMomento: number;
  saldoPendiente: number;
  saldoCapital: number;
  cuotasPagadasCount: number;
  cuotasPendientesCount: number;
  cuotasParcialmentePagadasCount: number;
  ultimaFechaPago?: string;
}

export const calcularTotalesObligacion = (
  data: any[] = [],
): TotalesObligacion => {
  let totalAmortizacionOriginal = 0;
  let totalComisionOriginal = 0;
  let pagadoHastaElMomento = 0;
  let cuotasPagadas = 0;
  let cuotasPendientes = 0;
  let cuotasParcialmentePagadas = 0;
  let saldoCapital = 0;
  let ultimaFechaPago = "";

  data.forEach((c: any) => {
    if (Number(c?.nroCuota) === 0) return;
    const capital = Number(c?.capital ?? 0);
    const interes = Number(c?.interes ?? 0);
    const comision = Number(c?.totalComision ?? 0);
    const pagObl = Number(c?.montoObligacionPagado ?? 0);
    const pagCom = Number(c?.montoComisionPagado ?? 0);
    const estado = String(c?.estado ?? "").toUpperCase();
    const estadoTotal = String(c?.estadoTotal ?? "").toUpperCase();
    const estadoComision = String(c?.estadoComision ?? "").toUpperCase();
    const tienePago =
      pagObl > 0 ||
      pagCom > 0 ||
      estado === "PAGADO" ||
      estadoTotal === "PAGADO" ||
      estadoComision === "PAGADO" ||
      String(c?.estadoPago ?? "").toUpperCase() === "P";

    if (tienePago) {
      const anio = Number(c?.anioCuota);
      const mes = Number(c?.mesCuota);
      const dia = Number(c?.diaCuota);
      const fecha =
        Number.isInteger(anio) && Number.isInteger(mes) && Number.isInteger(dia)
          ? `${anio}-${String(mes).padStart(2, "0")}-${String(dia).padStart(2, "0")}`
          : "";
      if (fecha > ultimaFechaPago) ultimaFechaPago = fecha;
    }

    totalAmortizacionOriginal += capital + interes;
    totalComisionOriginal += comision;
    pagadoHastaElMomento += pagObl + pagCom;

    const tieneImporteCobrable = capital + interes + comision > 0;
    if (!tieneImporteCobrable && !tienePago) return;

    if (
      estado === "PAGADO" ||
      (estadoTotal === "PAGADO" && estadoComision === "PAGADO")
    ) {
      cuotasPagadas += 1;
    } else {
      cuotasPendientes += 1;
      const saldoAmortizacion = Number(
        c?.saldoAmortizacionPendiente ??
          Math.max(capital - Number(c?.montoAmortizacionPagado ?? 0), 0),
      );
      saldoCapital += Math.max(saldoAmortizacion, 0);
      if (
        pagObl > 0 ||
        pagCom > 0 ||
        estado === "PARCIAL" ||
        estadoTotal === "PARCIAL"
      ) {
        cuotasParcialmentePagadas += 1;
      }
    }
  });

  const totalObligacion = totalAmortizacionOriginal + totalComisionOriginal;
  const saldoPendiente = Math.max(totalObligacion - pagadoHastaElMomento, 0);

  return {
    totalAmortizacionOriginal,
    totalComisionOriginal,
    totalObligacion,
    pagadoHastaElMomento,
    saldoPendiente,
    saldoCapital,
    cuotasPagadasCount: cuotasPagadas,
    cuotasPendientesCount: cuotasPendientes,
    cuotasParcialmentePagadasCount: cuotasParcialmentePagadas,
    ultimaFechaPago: ultimaFechaPago || undefined,
  };
};

export const useCronogramaTotalesQuery = (
  nemonico: string,
  enabled: boolean,
) => {
  return useQuery({
    queryKey: ["cronograma-totales-reprogramar", nemonico],
    queryFn: async () => {
      const res = await getCronogramaConsolidado(nemonico);
      const data: any[] = (res as any)?.data ?? [];
      return calcularTotalesObligacion(data);
    },
    enabled: !!nemonico && enabled,
    staleTime: 0,
  });
};
