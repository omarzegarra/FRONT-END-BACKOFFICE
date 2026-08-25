import httpClient from "@global/providers/HttpProvider/http.service";

export interface BuscarFacturaDesaplicacionRequest {
  numeroFactura?: string | null;
  numeroOperacion?: string | null;
  nombreCliente?: string | null;
  libreria?: string | null;
  estadoPago?: string | null;
  page: number;
  size: number;
}

export interface FacturaDesaplicacion {
  idRegistroPago: number | null;
  numeroOperacion: string | null;
  referenciaDocumento: number;
  factura: string;
  tipoDocumento: string;
  numeroFactura: string;
  fechaEmision: string;
  fechaAplicacion: string;
  codigoCliente: number;
  nombreCliente: string;
  codigoFideicomiso: number;
  nombreFideicomiso: string;
  concepto: string;
  moneda: string;
  monedaOperacion?: string;
  totalFactura: number;
  saldoPendiente: number;
  importePagado: number;
  importePagadoMonedaOperacion: number;
  montoMaximoDesaplicable: number;
  montoYaDesaplicado: number;
  importeOperacion: number;
  estadoPago: string;
  tienePagoRelacionado: boolean;
  totalFacturasRelacionadas: number | null;
  totalClientesRelacionados: number | null;
  totalAbonosRelacionados: number;
  facturasRelacionadas: string;
  abonosRelacionados: string;
  operacionesRelacionadas: string;
  clientesPagoRelacionados: string;
  libreria: string;
}

export interface BuscarFacturaDesaplicacionResponse {
  content: FacturaDesaplicacion[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
}

export interface PrevisualizacionDesaplicacionResponse {
  facturas: FacturaDesaplicacion[];
}

export interface DesaplicacionFacturaSeleccion {
  idRegistroPago: number;
  referenciaDocumento: number;
  montoDesaplicar: number;
}

export interface EjecutarDesaplicacionFacturaRequest {
  idsRegistroPago: number[];
  facturas: DesaplicacionFacturaSeleccion[];
  usuario: string;
}

export interface ResultadoDesaplicacionFactura {
  facturasProcesadas: number;
  respaldosGenerados: number;
  relacionesEliminadas: number;
  facturasActualizadas: number;
  pagosActualizados: number;
}

export const buscarFacturasDesaplicacion = async (
  params: BuscarFacturaDesaplicacionRequest
): Promise<BuscarFacturaDesaplicacionResponse> => {
  return httpClient(
    `/gestion-pagos-st/gestion-pagos/desaplicacion/facturas/buscar?page=${params.page}&size=${params.size}`,
    {
      method: "post",
      body: {
        numeroFactura: params.numeroFactura,
        numeroOperacion: params.numeroOperacion,
        nombreCliente: params.nombreCliente,
        libreria: params.libreria,
        estadoPago: params.estadoPago,
      },
    }
  );
};

export const previsualizarDesaplicacionFacturas = async (
  idsRegistroPago: number[]
): Promise<PrevisualizacionDesaplicacionResponse> => {
  return httpClient(`/gestion-pagos-st/gestion-pagos/desaplicacion/facturas/previsualizar`, {
    method: "post",
    body: {
      idsRegistroPago,
    },
  });
};

export const ejecutarDesaplicacionFacturas = async (
  payload: EjecutarDesaplicacionFacturaRequest
): Promise<ResultadoDesaplicacionFactura> => {
  return httpClient(`/gestion-pagos-st/gestion-pagos/desaplicacion/facturas/ejecutar`, {
    method: "post",
    body: payload,
  });
};