import { IDocumentType } from "@global/interface/documents-type.interface";
import { ISelectOptionGlobal } from "@global/interface/select.interface";

export const formatDocumentType = (
  data: IDocumentType[],
  documentFilter?: string
): ISelectOptionGlobal[] => {
  return data
  .filter(item => item.codigo !== documentFilter)
  .map((item) => ({
    label: item.descripcion,
    value: item.codigo,
  }));
};
