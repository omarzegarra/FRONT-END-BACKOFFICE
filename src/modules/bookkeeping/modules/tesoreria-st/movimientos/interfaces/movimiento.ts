export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

export interface Movimiento {
  idMovimiento: number;
  nroReferencia: string;
  concepto: string;
  montoDebito: number;
  montoCredito: number;
  moneda: string;
  fechaMovimiento: string;
  horaRegistro: string;
  codigoCuenta: string;
  nombreBanco: string;
  nroCuenta: string;
  origen: string;
  nombreDocumento: string;
}