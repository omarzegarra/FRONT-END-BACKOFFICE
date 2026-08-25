import { IUserFilter } from "../interfaces/user-fiter-interface";
import { UserFilterSchema } from "../schema/user-filter.schema";

export const formatUserFilter = (filter: UserFilterSchema): IUserFilter => {
  return {
    dni: filter.dni || null,
    apellidos: filter.lastName || null,
    nombre: filter.name || null,
    correo: filter.email || null,
  };
};
