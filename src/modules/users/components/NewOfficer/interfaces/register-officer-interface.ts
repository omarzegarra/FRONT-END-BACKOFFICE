export interface IRegisterOfficer {
  codEmpresa: number;
  codUsuario: number;
  codOfiUsuario: number;
  codPerfil: string;
}

export interface IRegisterOfficerBulk {
  codEmpresa: number;
  codUsuario: number;
  codOfiUsuarios: number[];
  codPerfil: string;
}