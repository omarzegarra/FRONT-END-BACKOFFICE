import { ISelectOptionGlobal } from "@global/interface/select.interface";

export const formatSelectInvestmentAdapter = (data: any): ISelectOptionGlobal[] => {
  return data.map((option) => {
    return {
      label: option.nemonicoYEmpresa,
      value: option.nemonico
    };
  });
};


export const formatSelectApplicationsAdapter = (data: any): ISelectOptionGlobal[] => {
  return data.map((option) => {
    return {
      label: option.aplicacion.trimEnd(),
      value: option.codTab.trimEnd()
    };
  });
};

export const formatSelectObligorsAdapter = (data: any): ISelectOptionGlobal[] => {
  return data.map((option) => {
    return {
      label: option.obligado.toString(),
      value: option.codObligado.toString()
    };
  });
};