import { IAddUserRequest } from "../interfaces/request/add-user-request.interface";
import { UserManageSchema } from "../schema/user-manage.schema";

export const formatAddUserAdapter = (data:UserManageSchema):IAddUserRequest => {
  return {
    dni: data.dniNumber,
    nom: data.name,
    apemat: data.maternalSurname,
    apepat: data.paternalSurname,
    celular: data.phone,
    correo: data.email,
    usu: data.userName,
    ...(data.company ? { codemp: +data.company } : {}),
  }

}