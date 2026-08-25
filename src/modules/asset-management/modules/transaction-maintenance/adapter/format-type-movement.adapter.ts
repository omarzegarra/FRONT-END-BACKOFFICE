import { ISelectOptionGlobal } from "@global/interface/select.interface";
import { ITypeMovementResponse } from "../interface/type-movement.interface";

export const formatTypeMovementAdapter = (
  data: ITypeMovementResponse[]
): ISelectOptionGlobal[] => {
  return data.map((item) => ({
    value: `${item.id}-${item.rubroDebe}-${item.cuentaDebe}-${item.rubroHaber}-${item.cuentaHaber}-${item.typeName}`,
    label: item.typeName,
  }));
};
