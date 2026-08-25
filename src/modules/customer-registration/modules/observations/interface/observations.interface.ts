export interface IObservationsResponse {
  idChat: number;
  codEmpresa: number;
  codCliente: number;
  cliente: string;
  fechaRegistro: string;
  observaciones: Observacione[];
}

export interface Observacione {
  idMensaje: number;
  mensaje: string;
  usuario: string;
  fechaEnvio: string;
  rol: string;
  archivos: IArchivoObservacion[];
}

export interface IArchivoObservacion {
  idFileObs: number;
  filename: string;
}

export interface IChatFormObservation {
  idChat: string;
  company: string;
  accountCode: string;
  customer: string;
  date: string;
  observations: IObservations[];
}

export interface IObservations {
  idMessage: string;
  message: string;
  user: string;
  dateSend: string;
  role: string;
  files: IFileObservation[];
}

export interface IFileObservation {
  idFileObs: string;
  filename: string;
}
