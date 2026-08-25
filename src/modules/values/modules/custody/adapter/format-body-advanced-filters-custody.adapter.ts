import { IAdvancedFilter } from "modules/values/interfaces/filter-advanced-interface";

interface IParams {
  seriFactura?: string;
  reprogramacion?: string;
  fechaVencimiento?: string;
}

export const formatAdapterBodyAdvancedFiltersCustody = (
  data: IAdvancedFilter
): IParams => {
  return {
    seriFactura: data.invoiceSeries || null,
    reprogramacion: null,
    fechaVencimiento: data.expirationDate ? data.expirationDate.replace(/-/g, "") : null,
  };
};
