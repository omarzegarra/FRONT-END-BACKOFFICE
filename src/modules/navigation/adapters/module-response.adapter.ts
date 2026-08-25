import { BASE_INTRANET } from "@global/constants/enums";
import { ModuleResponseSchema, ModuleSchema } from "../schemas/module.schema";

export const adapterModuleResponse = (itemData: ModuleResponseSchema): ModuleSchema => {

    return {
        code: itemData.codigo,
        description: itemData.descripcion,
        path: `/${BASE_INTRANET.BASE}/${itemData.ruta}`,
        icon: itemData.imagen,
        color: itemData.color,
        pathName: itemData.ruta,
    };
};