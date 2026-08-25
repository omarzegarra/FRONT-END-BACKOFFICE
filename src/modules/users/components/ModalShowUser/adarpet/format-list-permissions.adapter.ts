import { IPermission } from "../interfaces/permissions-response";

import { IPermission as IPermissionFormat } from "../../UserManage/interfaces/permission-interface";

export const formatListPermissionsAdapter = (
  permission: IPermission[]
): IPermissionFormat[] => {
  return permission.map((permission) => {
    return {
      module: {
        value: permission.codModulo.toString(),
        label: permission.descModulo,
      },
      menu: {
        value: permission.codMenu.toString(),
        label: permission.descMenu,
      },
      option: {
        value: permission.codOpcion.toString(),
        label: permission.descOpcion,
      },
      company: {
        value: permission.codEmpresa.toString(),
        label: permission.descEmpresa,
      },
    };
  });
};
