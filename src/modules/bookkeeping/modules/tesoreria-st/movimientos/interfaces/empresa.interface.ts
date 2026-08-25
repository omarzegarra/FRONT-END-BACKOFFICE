export interface Empresa {
  codemp: string;
  nomemp: string;
  estado: string;
  libreria: string;
  ruc: string;
  libficha: string;
}

export interface EmpresaResponse {
  lista: Empresa[];
}