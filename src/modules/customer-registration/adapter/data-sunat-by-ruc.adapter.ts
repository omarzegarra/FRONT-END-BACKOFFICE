import {
  IGetDataSunatByRucResponse,
  IGetDataSunatByRucResponseFormat,
} from "../interface/data-sunat-by-ruc.interface";
import { getStreetCodeByAddress } from "../utils/getStreetCodeByAddress";

export const formatDataSunatByRucAdapter = (
  data: IGetDataSunatByRucResponse
): IGetDataSunatByRucResponseFormat => {
  const firstActivity = data?.actividadesEconomicas?.[0] || "";
  const economicActivity = firstActivity.split(" - ")[1]?.trim() || "";

  return {
    address: data?.direccion || "",
    fullAddress: data?.direccionCompleta || "",
    ruc: data?.ruc || "",
    condition: data?.condicion || "",
    department: data?.ubigeoSunat.substring(0, 2) || "",
    province: data?.ubigeoSunat.substring(0, 4) || "",
    district: data?.ubigeoSunat || "",
    socialReason: data?.razonSocial.substring(0, 79) || "",
    status: data?.estado || "",
    sunatUbigeo: data?.ubigeoSunat || "",
    country: "PE",
    street: getStreetCodeByAddress(data?.direccion || ""),
    commercialName: data?.nombreComercial || "",
    startActivityDate: data?.fechaInicioActividades || "",
    economicActivity,
    developmentCountry: economicActivity ? "PE" : "",
  };
};
