import {
  Inversionista,
  InversionistaResponse,
} from "../types/inversionistas.types";

export const adaptInversionistas = (
  data: InversionistaResponse[],
): Inversionista[] => {
  return data
  .filter((item) => item.ccli01 != null && String(item.ccli01).trim() !== "")
  .map((item) => ({
    id: `${item.ccli01}-${item.ndoc01?.trim() ?? ""}`,
    ccli01: String(item.ccli01).trim(),
    name: item.nombre?.trim() || "Sin Nombre",
    documento: item.ndoc01?.trim() ?? "",
  }));
};
