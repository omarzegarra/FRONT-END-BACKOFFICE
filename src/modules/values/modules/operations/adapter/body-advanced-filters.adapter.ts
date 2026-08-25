import { AddvancedFiltersOperationsSchema } from "../schema/advancedFiltersOperations.schema";

interface IBody {
  seriFactura: string;
  fechaVencimiento: string;
  fechaEmision: string;
  nemonicoVa: string;
}

export const formatAdapterBodyAdvancedFiltersOperations = (
  data: AddvancedFiltersOperationsSchema
): IBody => {
  return {
    seriFactura: data.documentNumber || null,
    fechaVencimiento: data.expirationDate
      ? data.expirationDate.replace(/-/g, "")
      : null,
    fechaEmision: data.issueDate ? data.issueDate.replace(/-/g, "") : null,
    nemonicoVa: data.investment || null,
  };
};
