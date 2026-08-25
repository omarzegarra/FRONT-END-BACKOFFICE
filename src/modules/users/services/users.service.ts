import httpClient from "@global/providers/HttpProvider/http.service";
import { IGetUsersListCopyResponse } from "../components/NewOfficer/interfaces/users-list-copy-interface";
import { IUserResponse, User } from "../interfaces/user-list-interface";
import { IUserFilter } from "../interfaces/user-fiter-interface";
import { IAddUserRequest } from "../components/UserManage/interfaces/request/add-user-request.interface";
import { IGetModulesResponse } from "../components/UserManage/interfaces/response/get-modules-respone.interface";
import { IGetMenuResponse } from "../components/UserManage/interfaces/response/get-menu-response.interface";
import { IGetOptionResponse } from "../components/UserManage/interfaces/response/get-option-response.interface";
import { IGetCompanyResponse } from "../components/UserManage/interfaces/response/get-company-response.interface";
import { IRegisterPermissionRequest } from "../components/UserManage/interfaces/request/register-permission-request.interface";
import { IEditUserRequest } from "../components/UserManage/interfaces/request/edit-user-request.interface";
import { IGetProfileResponse } from "../components/UserManage/interfaces/response/get-profile-response.interface";
import {
  IGetPermissions,
  IPermission,
} from "../components/ModalShowUser/interfaces/permissions-response";
import { IGetOfficersResponse } from "../components/UserManage/interfaces/response/get-officer-response.interface";
import { IRegisterOfficer, IRegisterOfficerBulk } from "../components/NewOfficer/interfaces/register-officer-interface";
import { IGetCompaniesOfficerResponse } from "../components/NewOfficer/interfaces/get-companies-officer-interface";
import { IModuleById } from "../components/ModalShowUser/interfaces/modules-by-id-interface";
import { IDeletePermissionRequest } from "../components/UserManage/interfaces/request/delete-permission-request";
import { IGetOfficersByIdResponse } from "../components/NewOfficer/interfaces/officers-by-id-interface";
import { IDeleteOfficerRequest } from "../components/NewOfficer/interfaces/delete-officer-interface";
import { IVerifyUserRequest } from "../components/UserManage/interfaces/request/verify-user-request.interface";

export const getUsers = (
  page?: number,
  size?: number,
  body?: IUserFilter
): Promise<IUserResponse> => {
  const numberPage = page ? `page=${page}` : "page=1";
  const numberSize = size ? `&size=${size}` : "&size=5";

  const filter = numberPage + numberSize + "&sort=codusu,desc";

  return httpClient(`usuario/listar?${filter}`, {
    method: "post",
    body: body,
  });
};

export const enableStatusUser = (id: number): Promise<void> => {
  return httpClient(`usuario/${id}/enable`, {
    method: "put",
  });
};

export const disabledStatusUser = (id: number): Promise<void> => {
  return httpClient(`usuario/${id}/disable`, {
    method: "put",
  });
};

interface errorUser {
  dni: string[];
}

export const addUser = (body: IAddUserRequest): Promise<User> => {
  return httpClient("usuario", {
    method: "post",
    body,
  });
};

export const getModules = (): Promise<IGetModulesResponse[]> => {
  return httpClient("permiso/buscar-lista/modulo", {
    method: "get",
  });
};

export const getMenu = (id: string): Promise<IGetMenuResponse[]> => {
  return httpClient(`permiso/buscar-lista/menu?idPadre=${id}`, {
    method: "get",
  });
};

export const getOption = (id: string): Promise<IGetOptionResponse[]> => {
  return httpClient(`permiso/buscar-lista/opcion?idPadre=${id}`, {
    method: "get",
  });
};

export const getCompanies = (): Promise<IGetCompanyResponse[]> => {
  return httpClient("permiso/buscar-lista/empresa", {
    method: "get",
  });
};

export const registerPermission = (
  body: IRegisterPermissionRequest
): Promise<void> => {
  return httpClient("permiso/registrar", {
    method: "post",
    body,
  });
};

export const editUser = (id: number, body: IEditUserRequest): Promise<void> => {
  return httpClient(`usuario/${id}`, {
    method: "put",
    body,
  });
};

export const getProfiles = (): Promise<IGetProfileResponse[]> => {
  return httpClient("permiso/listar-perfiles", {
    method: "get",
  });
};

export const getPermissions = (id: number): Promise<IGetPermissions[]> => {
  return httpClient(`permiso/${id}/listar`, {
    method: "get",
  });
};

export const getOfficers = (id: string): Promise<IGetOfficersResponse[]> => {
  return httpClient(`permiso/listar-oficiales/${id}`, {
    method: "get",
  });
};

export const registerOfficer = (body: IRegisterOfficer): Promise<void> => {
  return httpClient("funcionario", {
    method: "post",
    body,
  });
};

export const registerOfficerBulk = (bodies: IRegisterOfficerBulk[]): Promise<unknown[]> => {
  return Promise.all(
    bodies.map((body) =>
      httpClient("funcionario", {
        method: "post",
        body,
      })
    )
  );
};

export const getCompaniesByOfficer = (): Promise<
  IGetCompaniesOfficerResponse[]
> => {
  return httpClient("permiso/buscar-lista/empresa-asignacion-funcionario", {
    method: "get",
  });
};

export const getModuleById = (id: number): Promise<IModuleById[]> => {
  return httpClient(`permiso/${id}/modulos`, {
    method: "get",
  });
};

export const getPermissionById = (
  id: number,
  page: number,
  size: number,
  search: string
): Promise<IGetPermissions> => {
  const searchQuery = search === "" ? "" : `&search=${search}`;

  return httpClient(
    `permiso/${id}/listar-pagination?page=${page}&size=${size}${searchQuery}`,
    {
      method: "get",
    }
  );
};

export const getListPermissionsAll = (id: number): Promise<IPermission[]> => {
  return httpClient(`permiso/${id}/listar`, {
    method: "get",
  });
};

export const deletePermission = (
  body: IDeletePermissionRequest
): Promise<void> => {
  return httpClient("permiso/eliminar-registro", {
    method: "delete",
    body,
  });
};

export const getListOfficersById = (
  id: number
): Promise<IGetOfficersByIdResponse[]> => {
  return httpClient(`funcionario/${id}/funcionarios-sin-paginacion`, {
    method: "get",
  });
};

export const delteOfficer = (body:IDeleteOfficerRequest):Promise<void> => {
  return httpClient("funcionario", {
    method: "delete",
    body
  });
};

export const verifyUser = (body:IVerifyUserRequest):Promise<void> => {
  return httpClient("usuario/verificacion-usuario", {
    method: "post",
    body
  });
};

export const getUsersListForCopy = (): Promise<IGetUsersListCopyResponse[]> => {
  return httpClient("usuario/activos-select", {
    method: "get",
  });
};

export const getOfficersByCompanyForCopy = (body: {
  codusu: number;
  codemp: number;
}): Promise<IGetOfficersByIdResponse[]> => {
  return httpClient("funcionario/funcionarios-sin-paginacion-por-empresa", {
    method: "post",
    body,
  });
};