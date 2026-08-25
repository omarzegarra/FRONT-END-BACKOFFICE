import httpClient from "@global/providers/HttpProvider/http.service";

export const getPatrimonios = async (q?: string) => {
  const url = q
    ? `st-emisiones/api/v1/patrimonios?q=${q}`
    : `st-emisiones/api/v1/patrimonios`;
  return httpClient<any>(url, {
    method: "get",
  });
};

export const getEmisionesPatrimonio = async (codsubg: string) =>
  httpClient<any>(`st-emisiones/api/v1/patrimonios/${codsubg}/emisiones`, {
    method: "get",
  });
