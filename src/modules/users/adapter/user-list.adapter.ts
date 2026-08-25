import { IUser } from "../interfaces/user-interface";
import { User } from "../interfaces/user-list-interface";

export const formatUserList = (data:User[]):IUser[] => {
  return data.map((user) => {
    return {
      code: user.codusu,
      user: user.usu,
      dni: user.dni,
      name: user.nom,
      patternalSurname: user.apepat,
      maternalSurname: user.apemat,
      cellphone: user.celular,
      email: user.correo,
      status: user.est,
      company: user.codemp != null ? String(user.codemp) : null,
    }
  })
}