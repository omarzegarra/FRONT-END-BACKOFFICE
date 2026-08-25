import { IGetOfficersResponse } from "../../UserManage/interfaces/response/get-officer-response.interface";

interface ISelectOption {
  label: string;
  value: string;
}

export const formatOfficersAdapter = (
  data: IGetOfficersResponse[]
): ISelectOption[] => {
  return data.map((option) => {
    return {
      label: `${option.codOfi} - ${option.descripcion}`,
      value: option.codOfi.toString(),
    };
  });
};
