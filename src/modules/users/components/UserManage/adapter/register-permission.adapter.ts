import { IPermission } from "../interfaces/permission-interface";
import { IRegisterPermissionRequest } from "../interfaces/request/register-permission-request.interface";

export const formatRegisterPermission = (
  data: IPermission, userId: number
): IRegisterPermissionRequest => {
  return {
    codModulo: +data.module.value,
    codUsuario: userId,
    codOpcion: +data.option.value,
    empresaList: [+data.company.value],
  };
};
