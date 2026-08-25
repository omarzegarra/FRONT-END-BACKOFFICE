import {
  AsignacionValorRequest,
  InvestorToAssign,
  PreviewNemonicoRequest,
} from "../types/asignacionValores.types";

const TIPO_MONEDA_NEMONICO_MAP: Record<string, string> = {
  "1": "SOL",
  "2": "USD",
};

const stripEmisorPrefix = (emisor: string): string => {
  return emisor?.startsWith("P") ? emisor.slice(1) : emisor;
};

export const adaptPreviewNemonicoParams = (
  formData: any,
  codpatrim: string,
): PreviewNemonicoRequest => {
  return {
    emisor: stripEmisorPrefix(formData.emisor),
    moneda:
      TIPO_MONEDA_NEMONICO_MAP[formData.tipoMoneda] ?? formData.tipoMoneda,
    instrumento: formData.tipoInstrumento,
  };
};

export const adaptAsignacionRequest = (
  nemonico: string,
  investor: InvestorToAssign,
): AsignacionValorRequest => {
  return {
    nemonico,
    codigoCliente: Number(investor.id),
    cantidad: Number(investor.quantity),
  };
};
