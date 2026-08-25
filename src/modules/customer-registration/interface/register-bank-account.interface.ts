export interface IBankAccountBody {
  registro: string;
  tipoDocumento: string;
  numeroDocumento: string;
  codCliente: string;
  parCodSec: number;
  parCodBanco: string;
  parTCuenta: string;
  parMoneda: string;
  parNroCuenta: string;
  parNroCCI: string;
  company: string;
  usuario: string;
}

export interface IRemoveAccountBankNatural {
  codigoCliente: number;
  codigoBanco: string;
  tipoCuenta: string;
  codigoMoneda: string;

  company?: string;
  tipoDocumento?: string;
  numeroDocumento?: string;
  usuario?: string;
}
