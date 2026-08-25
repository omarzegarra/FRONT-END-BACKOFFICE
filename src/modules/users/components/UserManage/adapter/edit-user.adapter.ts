import { IUser } from "modules/users/interfaces/user-interface";
import { IEditUserRequest } from "../interfaces/request/edit-user-request.interface";
import { UserManageSchema } from "../schema/user-manage.schema";

export const formatEditUserAdapter = (data: UserManageSchema, user: IUser):IEditUserRequest  => {
  return {
    dni: data.dniNumber,
    nom: data.name,
    apemat: data.maternalSurname,
    apepat: data.paternalSurname,
    celular: data.phone,
    correo: data.email,
    usu: data.userName,
    est: user.status,
    pass: "",
    ...(data.company ? { codemp: +data.company } : {}),
  }
}