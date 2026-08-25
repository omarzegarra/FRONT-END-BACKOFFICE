import { IOfficer } from "../interfaces/officer-interface";
import { IGetOfficersByIdResponse } from "../interfaces/officers-by-id-interface";

export const formatListOfficerById = (data: IGetOfficersByIdResponse[]):IOfficer[] => {
  return data.map((officer) => {
    return {
      company: {
        value: officer.codEmpresa.toString(),
        label: officer.nombreEmpresa,
      },
      officer: {
        value: officer.codOfiUsuario.toString(),
        label: officer.descripcionUsuario,
      },
      profile: {
        value: officer.codPerfil,
        label: officer.nombrePerfil,
      }
    }
  })
}