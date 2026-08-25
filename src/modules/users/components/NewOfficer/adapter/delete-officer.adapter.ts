import { IDeleteOfficerRequest } from "../interfaces/delete-officer-interface";
import { IOfficer } from "../interfaces/officer-interface";

export const formatDeleteOfficer = (data:IOfficer, user: number): IDeleteOfficerRequest => {
 return {
  codEmpresa: +data.company.value,
  codOfiUsuario: +data.officer.value,
  codUsuario: user,
 }
}