import {
  InversionistasPosicion,
  InversionistasPosicionResponse,
} from "../types/inversionistasPosicion.types";

export const adaptInversionistasPosicion = (
  data: InversionistasPosicionResponse[],
): InversionistasPosicion[] => {
  return data.map((item) => ({
    id: item.ccli01 ?? "",
    name: item.nombre?.trim() || "Sin Nombre",
    totalValorNominal: Number(item.vnom01_TOTAL) ?? 0,
    documento: item.ndoc01?.trim() ?? "",
  }));
};
