import {
  IFondoItem,
  IFondoSinHDIItem,
  IImportantFactsData,
  IImportantFactsRowDisplay,
  IOption,
} from "../interfaces/important-facts.interface";

const MONTH_NAMES: Record<string, string> = {
  "1": "Enero",
  "2": "Febrero",
  "3": "Marzo",
  "4": "Abril",
  "5": "Mayo",
  "6": "Junio",
  "7": "Julio",
  "8": "Agosto",
  "9": "Septiembre",
  "10": "Octubre",
  "11": "Noviembre",
  "12": "Diciembre",
};

export const getResponseList = <T = any>(response: any): T[] => {
  if (!response) return [];
  if (Array.isArray(response)) return response as T[];
  if (Array.isArray(response?.lista)) return response.lista as T[];
  if (Array.isArray(response?.data)) return response.data as T[];
  if (Array.isArray(response?.data?.content)) return response.data.content as T[];
  if (Array.isArray(response?.data?.data?.content)) return response.data.data.content as T[];
  if (Array.isArray(response?.content)) return response.content as T[];
  return [];
};

export const mapCatalogItem = (item: any): IOption => ({
  codigo: String(item?.code ?? item?.codigo ?? item?.id ?? ""),
  descripcion: item?.description ?? item?.descripcion ?? item?.name ?? item?.nombre ?? "",
});

export const mapMonthCatalogItem = (item: any): IOption => {
  const code = String(item?.code ?? item?.codigo ?? item?.id ?? "");
  const normalizedCode = String(Number(code));
  return {
    codigo: code,
    descripcion: MONTH_NAMES[normalizedCode] ?? item?.description ?? item?.descripcion ?? item?.name ?? item?.nombre ?? "",
  };
};

export const mapImportantFactRow = (item: any): IImportantFactsRowDisplay => ({
  id: item.id ?? 0,
  fechaHecho: item.date ?? "",
  primerResumen: item.summary ?? item.firstSummary ?? "",
  estado: item.status ?? item.publicationStatus ?? "",
  observaciones: item.observations ?? "",
  fundList: Array.isArray(item.fundList) ? item.fundList : [],
});

export const mapFondoItem = (item: any): IFondoItem => ({
  codigo: String(item?.code ?? item?.codigo ?? item?.fundCode ?? item?.codigoFondo ?? ""),
  descripcion: item?.description ?? item?.descripcion ?? item?.fundName ?? item?.nombreFondo ?? item?.name ?? "",
  selected: item?.selected ?? false,
  adicional: item?.additional ?? item?.adicional ?? "",
});

export const mapFondoListItem = (item: any): IFondoItem => ({
  codigo: String(item?.code ?? item?.codigo ?? item?.fundCode ?? item?.codigoFondo ?? ""),
  descripcion: item?.description ?? item?.descripcion ?? item?.fundName ?? item?.nombreFondo ?? item?.name ?? "",
  selected: false,
  adicional: String(item?.additional ?? item?.adicional ?? "").toUpperCase() === "PRIVADO" ? "Privado" : "Público",
});

export const mapWithoutHdiItem = (item: any): IFondoSinHDIItem => ({
  codigoFondo: String(item.codigoFondo ?? item.fundCode ?? item.code ?? item.codigo ?? ""),
  nombreFondo: item.nombreFondo ?? item.fundName ?? item.description ?? item.descripcion ?? "",
  selected: false,
});

export const getPaginationMeta = (response: any) => ({
  totalElements: Number(
    response?.totalElements ??
      response?.data?.totalElements ??
      response?.data?.data?.totalElements ??
      0,
  ),
  totalPages: Number(
    response?.totalPages ??
      response?.data?.totalPages ??
      response?.data?.data?.totalPages ??
      0,
  ),
  number: Number(
    response?.number ??
      response?.data?.number ??
      response?.data?.data?.number ??
      0,
  ),
  size: Number(
    response?.size ??
      response?.data?.size ??
      response?.data?.data?.size ??
      10,
  ),
});
