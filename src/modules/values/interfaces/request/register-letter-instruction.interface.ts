export interface IRegisterLetterInstructionRequestFormat {
  company: string;
  reference: string;
  customer: string;
  signedBy: string;
}

export interface IRegisterLetterInstructionRequest {
  codEmpresa: number;
  codCliente: number;
  referencia: string;
  firmadoPor: string;
  usuario: string;
}

export interface IBodyGetLetterInstruction {
  codEmpresa: number;
  codCarta: number;
}

export interface IBodyUpdateLetterInstruction {
  codCarta: number;
  codEmpresa: number;
  codCliente: number;
  referencia: string;
  firmadoPor: string;
  usuario: string;
}
