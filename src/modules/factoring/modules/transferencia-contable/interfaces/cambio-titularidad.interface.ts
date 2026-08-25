export interface FuenteCambioTitularidad {
  rcpro01: string;
  rthold01: string;
  clienteAnterior: string | null;
  numdoc01: string;
  isin01: string;
  nreg10: number;
  estadoCavali: string | null;
  idCambioTitularidad: number | null;
  dia: number;
  mes: number;
  anio: number;
  cantidadEnvios: number | null;
  cantidadErrores: number | null;
  nombreDestinatario: string | null;
}

export interface HistorialCambioTitularidad {
  idCambioTitularidad: number;
  idLote: number | null;
  estado: string | null;
  fechaEnvio: string | null;
  numRegistro: number;
  rucProveedor: string | null;
  rutHolder: string | null;
  numDocumento: string | null;
  isin: string | null;
  respuesta: string | null;
}
