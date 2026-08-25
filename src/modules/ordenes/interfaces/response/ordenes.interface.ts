export interface IOrden {
  tipo: string;               // M, R, S
  fechaIngreso: string;       // dd/mm/yyyy
  nroOrden: string;
  tipoOperacion: string;      // C=Compra, V=Venta
  nemonicoNombre: string;
  cantidadTitulos: string;
  precioUnitario: string;
  tipoPrecio: string;         // PM o vacío
  funcionarioIngreso: string;
  firma: string;              // F o vacío
  usuario: string;
  estado: string;
  nombreCliente: string;
  codCliente: string;
  estadoTrade: string;
  estadoDoc: string;
  moneda: string;
  nroPoliza: string;
}

export interface IOrdenesPageData {
  content: IOrden[];
  totalElements: number;
  totalPages: number;
  page: number;
  size: number;
}

export interface IOrdenesResponse {
  status: string;
  message: string;
  data: IOrdenesPageData;
}
