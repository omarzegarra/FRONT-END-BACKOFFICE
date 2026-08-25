import {
  IReportClientRaw,
  IReportClientRow,
} from "../interface/report-clients.interface";

export const formatReportClientsAdapter = (
  data: IReportClientRaw[]
): IReportClientRow[] => {
  return data.map((raw) => ({
    empresa: raw.empresa ?? "-",
    estado: raw.estadoDeFicha ?? "-",
    codigoCliente: raw.codigoCliente ?? "-",
    nombreDenominacion: raw.nombreCliente ?? "-",
    tipoDocumento: raw.tipoDeDocumento ?? "-",
    numeroDocumento: raw.numeroDocumento ?? "-",
    tipoVinculacion: raw.tipoVinculacion ?? "-",
    rut: raw.rut ?? "-",
    tipoRegimen: raw.tipoRegimen ?? "-",
    funcionario: raw.nombreFuncionario ?? "-",
  }));
};
