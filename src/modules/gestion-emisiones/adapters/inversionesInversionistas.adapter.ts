import {
  InversionInversionesResponse,
  InversionInversiones,
} from "../types/inversionesInversionistas.types";

export const adaptInversionesInversionista = (
  data: InversionInversionesResponse[],
): InversionInversiones[] => {
  return data.map((item) => {
    return {
      nemonico: item.nemonico,
      numeroEmision: item.numeroEmision,
      emision: `Emisión ${item.numeroEmision}`,
      valorNominal: Number(item.valorNominal),
      valorFuturo: Number(item.valorFuturo),
      valorActual: Number(item.valorActual),
      moneda: item.moneda,
    };
  });
};
