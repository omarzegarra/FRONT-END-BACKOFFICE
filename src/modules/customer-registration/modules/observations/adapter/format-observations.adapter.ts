import {
  IChatFormObservation,
  IObservationsResponse,
} from "../interface/observations.interface";

export const formatObsertvations = (
  data: IObservationsResponse
): IChatFormObservation => {
  return {
    idChat: String(data.idChat),
    company: String(data.codEmpresa),
    accountCode: String(data.codCliente),
    customer: data.cliente,
    date: data.fechaRegistro,
    observations: data.observaciones.map((ob) => ({
      idMessage: String(ob.idMensaje),
      message: ob.mensaje,
      user: ob.usuario,
      dateSend: ob.fechaEnvio,
      role: ob.rol,
      files: ob.archivos.map((file) => ({
        idFileObs: String(file.idFileObs),
        filename: file.filename,
      })),
    })),
  };
};
