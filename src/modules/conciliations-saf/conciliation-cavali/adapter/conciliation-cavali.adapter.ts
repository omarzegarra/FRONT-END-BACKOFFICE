import { IResultConciliation, IResultConciliationFormatted, ISummaryConciliation, ISummaryConciliationFormatted } from "../interfaces/conciliation-cavali.interface";

export const formatDetailedResult = (data: IResultConciliation[]): IResultConciliationFormatted[] => {
  return data.map(v => (
    {
      intermCode: v.codIntermediario,
      intermName: v.nombreIntermediario,
      codRut: v.codRut,
      V13NOMINT: v.V13NOMINT,
      fundCode: v.codFondo,
      fundName: v.nombreFondo,
      participantCode: v.codParticipe,
      participant: v.participe,
      quotasCavali: v.cantCuotasCavali,
      quotasPurchased: v.cantCuotasCompra,
      quotasSold: v.cantCuotasVenta,
      quotasSaf: v.cantCuotasSaf,
      stockDiff: v.diferenciaCuota
    }
  ));
}

export const formatSummaryResult = (data: ISummaryConciliation[]): ISummaryConciliationFormatted[] => {
  return data.map(v => (
    {
      codSaf: v.codSaf,
      fundName: v.nombreFondo,
      isin: v.isin,
      quotasSaf: v.cantCuotasSaf,
      quotasCavali: v.cantCuotasCavali,
      stockDiff: v.diferenciaCuota,
      existDiffQuota: v.existDiferenciaCuota == "1"
    }
  ));
}

