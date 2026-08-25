import { MenuResponseSchema, MenuSchema } from "../schemas/module.schema";

export const adapterMenuResponse = (data: MenuResponseSchema[], responseIcon: {[key: string]: string}): MenuSchema[] => {
    return data
    .map((option) => ({
      code: option.codigo,
      description: option.descripcion,
      icon: responseIcon[option.ruta] || null,
    }))
    ;
  };