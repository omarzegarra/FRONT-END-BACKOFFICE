import { IOfficer } from "../interfaces/officer-interface";
import { IRegisterOfficer, IRegisterOfficerBulk } from "../interfaces/register-officer-interface";

export const formatRegisterOfficer = (data: IOfficer, idUser: number): IRegisterOfficer => {
  return {
    codEmpresa: +data.company.value,
    codOfiUsuario: +data.officer.value,
    codPerfil: data.profile.value,
    codUsuario: idUser,
  };
};

export const formatRegisterOfficerBulk = (officers: IOfficer[], idUser: number): IRegisterOfficerBulk[] => {
  const map: Record<string, IRegisterOfficerBulk> = {};
  for (const officer of officers) {
    const key = officer.company.value;
    if (!map[key]) {
      map[key] = {
        codEmpresa: +officer.company.value,
        codOfiUsuarios: [],
        codPerfil: officer.profile.value,
        codUsuario: idUser,
      };
    }
    map[key].codOfiUsuarios.push(+officer.officer.value);
  }
  return Object.values(map);
};