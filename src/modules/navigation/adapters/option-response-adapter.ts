import { BASE_INTRANET } from "@global/constants/enums";
import { OptionResponseSchema, OptionSchema } from "../schemas/module.schema";

export const adapterOptionResponse = (
  data: OptionResponseSchema[],
  pathNameModule: string
): OptionSchema[] => {
  return data.map((option) => {
    const ruta =
      pathNameModule === "corporate-website" && option.rutaIntranet === "pages"
        ? "home"
        : option.rutaIntranet;
    return {
      code: option.codigo,
      description: option.descripcion,
      path: `/${BASE_INTRANET.BASE}/${pathNameModule}/${ruta}`,
      pathName: ruta,
      label: option.descripcion,
      accesos: option.accesos, // Preservar el campo de accesos
    };
  });
};
