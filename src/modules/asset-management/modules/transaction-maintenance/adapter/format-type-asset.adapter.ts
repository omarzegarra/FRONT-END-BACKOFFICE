import { ISelectOptionGlobal } from "@global/interface/select.interface";
import { ITypeAssetResponse } from "../interface/type-asset.interface";

export const formatTypeAssetAdapter = (
  data: ITypeAssetResponse[]
): ISelectOptionGlobal[] => {
  return data.map((item) => ({
    value: String(item.id),
    label: item.name,
  }));
};
