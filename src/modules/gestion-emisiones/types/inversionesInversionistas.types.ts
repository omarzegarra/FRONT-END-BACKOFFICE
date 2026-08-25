export interface InversionInversionesResponse {
  nemonico: string;
  numeroEmision: number;
  valorNominal: number;
  valorFuturo: number;
  valorActual: number;
  moneda: string;
  tasa: number;
  estado: string;
}

export interface InversionInversiones {
  nemonico: string;
  numeroEmision: number;
  emision: string;
  valorNominal: number;
  valorFuturo: number;
  valorActual: number;
  moneda: string;
}
