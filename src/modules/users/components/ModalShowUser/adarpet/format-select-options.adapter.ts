import { IModuleById } from "../interfaces/modules-by-id-interface";

export const selectAdapterModule = (options: IModuleById[]) => {
  return options.map((option) => ({
    value: option.descripcion,
    label: option.descripcion,
  }));
}