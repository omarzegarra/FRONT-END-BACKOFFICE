import { IBodyCompanyPermissionRequest } from "modules/values/interfaces/request/company-permission.interface";

export const formatGetCompanyPermission = (userCode: number, moduleCode: number, optionCode: number):IBodyCompanyPermissionRequest => {
  return {
    codUsuario: userCode,
    codModulo: moduleCode,
    codOpcion: optionCode
  }
}