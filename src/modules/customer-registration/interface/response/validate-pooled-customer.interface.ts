export interface IValidatePooledCustomerResponse {
  existeEmpresa: boolean;
  codigoCliente: number;
}

export interface IValidatePooledCustomer {
  existsCompany: boolean;
  customerCode: number;
  message: string;
}
