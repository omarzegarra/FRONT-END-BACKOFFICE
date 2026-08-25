import { IPermission } from "../interfaces/permission-interface";
import { IDeletePermissionRequest } from "../interfaces/request/delete-permission-request";

export const formatDeletwPermission = (
  data: IPermission,
  userId: number
): IDeletePermissionRequest => {
  return {
    codModulo: +data.module.value,
    codUsuario: userId,
    codOpcion: +data.option.value,
    codEmpresa: +data.company.value,
  };
};
