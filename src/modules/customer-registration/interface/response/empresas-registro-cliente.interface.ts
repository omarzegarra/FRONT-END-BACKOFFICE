export interface IEmpresaRegistroCliente {
  codigoEmpresa: number;
  nombreEmpresa: string;
}

export interface IEmpresasRegistroClienteResponse {
  status: string;
  message: string;
  data: IEmpresaRegistroCliente[];
}
