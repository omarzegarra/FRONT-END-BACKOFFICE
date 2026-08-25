import { IBookRequest } from "modules/accounting/interfaces/request/book.request.interface";

export const formatLedgerAdapter = (data: IBookRequest, file: File, hasAccountingPlan: string): IBookRequest => {
  return {
    ...data,
    filename: file.name,
    tienePlanContable: hasAccountingPlan
  };
};