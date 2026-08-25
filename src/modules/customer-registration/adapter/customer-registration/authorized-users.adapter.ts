import { ISelectOptionGlobal } from "@global/interface/select.interface";
import { IListAuthorizedResponse } from "../../interface/response/list-authorized-response.interface";

export const formatGetListAuthorized = (
  data: IListAuthorizedResponse[],
): ISelectOptionGlobal[] =>
  data.map((item) => ({
    label: item.desFuncionario,
    value: item.codFuncionario,
  }));
