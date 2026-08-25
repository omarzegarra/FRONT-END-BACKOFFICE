import { ICatalogData } from "modules/customer-registration/interface/response-customer-registration";
import { normalizeToName } from "../adapter/origin-funds-data.adapter";

const FUND_ID_MAP: Record<string, number[]> = {
  "22": [7, 8, 9, 10, 11, 12],
  "21": [1, 2, 3, 4, 5, 6],
  "23": [1, 2, 3, 4, 5, 6],
};

export const buildFields = (apiData: ICatalogData[], codigoEmpresa: string) => {
  //const ids = FUND_ID_MAP[codigoEmpresa] || [];

  return [
    ...apiData
      .sort((a, b) => Number(a.codigo) - Number(b.codigo))
      .map((item, index) => ({
        label: item.descripcion,
        name: normalizeToName(item.descripcion),
        codigo: item.codigo,
      })),
  ];
};

export const buildOperationsPayload = (
  selected: string[] = [],
  operationsFromApi: any[]
) => {
  return operationsFromApi.map((op) => ({
    id: op.value,
    estado: selected.includes(op.value),
  }));
};

export const buildDefaultValues = (fields: any[]) => {
  const values: Record<string, any> = {};

  fields.forEach((field) => {
    values[field.name] = false;
  });

  return {
    ...values,
    others: false,
    otherOriginFunds: "",
    declarationOriginFunds: false,
    confirmationRut: "",
    bankDataArr: [],
    operations: [],
  };
};
