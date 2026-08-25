import { createSelectAdapter } from "@global/adapters/create-select-adapter";
import {
  ICatalogItem,
  IFondoItem,
  IFondoSinHDIItem,
  IImportantFactsRowDisplay,
} from "../interfaces/important-facts.interface";

const IMPORTANT_FACTS_STATUS_LABELS: Record<string, string> = {
  P: "PENDIENTE",
  O: "OBSERVADO",
  F: "APROBADO",
  A: "APROBADO",
  E: "ELIMINADO",
};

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

const getListFromResponse = (response: any) => {
  const list = response?.data ?? response?.lista ?? [];
  return Array.isArray(list) ? list : [];
};

const getResponseData = (response: any) => response?.data ?? response ?? {};

export const mapCatalogItem = (item: any): ICatalogItem => ({
  codigo: String(item?.code ?? item?.codigo ?? ""),
  descripcion: item?.description ?? item?.descripcion ?? "",
});

export const formatCatalogList = createSelectAdapter("descripcion", "codigo");

export const formatMonthCatalogList = (items: any[]): ICatalogItem[] => {
  return items.map((item) => {
    const code = String(item?.code ?? item?.codigo ?? "");
    const normalizedCode = String(Number(code));
    return {
      codigo: code,
      descripcion: MONTH_NAMES[normalizedCode] ?? item?.description ?? item?.descripcion ?? "",
    };
  });
};

export const getImportantFactStatusLabel = (status: string): string => {
  const normalizedStatus = String(status ?? "").toUpperCase();
  return IMPORTANT_FACTS_STATUS_LABELS[normalizedStatus] ?? status ?? "";
};

export const formatImportantFactsList = (items: any[]): IImportantFactsRowDisplay[] => {
  return items.map((item) => ({
    id: item.id ?? 0,
    fechaHecho: item.date ?? "",
    primerResumen: item.summary ?? item.firstSummary ?? "",
    estado: getImportantFactStatusLabel(item.status ?? item.publicationStatus ?? ""),
    observaciones: item.observations ?? "",
  }));
};

export const formatImportantFactsResponse = (response: any) => {
  const data = getResponseData(response);
  const list = Array.isArray(data) ? data : [];
  return {
    lista: formatImportantFactsList(list),
  };
};

export const formatFondosList = (items: any[]): IFondoItem[] => {
  return items.map((item) => ({
    codigo: String(item?.code ?? item?.codigo ?? item?.fundCode ?? item?.codigoFondo ?? ""),
    descripcion: item?.description ?? item?.descripcion ?? item?.fundName ?? item?.nombreFondo ?? item?.name ?? "",
    selected: item?.selected ?? false,
    adicional: item?.additional ?? "",
  }));
};

export const formatFondosFromCatalog = (data: any): IFondoItem[] => {
  const content = Array.isArray(data?.content) ? data.content : [];
  return formatFondosList(content);
};

export const formatFondosListWithPrivado = (items: any[]): IFondoItem[] => {
  return items.map((item) => ({
    codigo: String(item?.code ?? item?.codigo ?? item?.fundCode ?? item?.codigoFondo ?? ""),
    descripcion: item?.description ?? item?.descripcion ?? item?.fundName ?? item?.nombreFondo ?? item?.name ?? "",
    selected: false,
    adicional: String(item?.additional ?? "").toUpperCase() === "PRIVADO" ? "Privado" : "Público",
  }));
};

export const formatFondosSinHDIList = (items: any[]): IFondoSinHDIItem[] => {
  return items.map((item) => ({
    codigoFondo: item?.codigoFondo ?? item?.fundCode ?? "",
    nombreFondo: item?.nombreFondo ?? item?.fundName ?? "",
    selected: item?.selected ?? false,
  }));
};

export const formatFondosSinHDIResponse = (response: any): IFondoSinHDIItem[] => {
  const data = getResponseData(response);
  const list = Array.isArray(data) ? data : [];
  return formatFondosSinHDIList(list);
};

export const formatResponseList = <T>(response: any, mapper: (item: any) => T): T[] => {
  const data = getResponseData(response);
  const list = Array.isArray(data) ? data : [];
  return list.map(mapper);
};

export const getYearsList = (response: any): ICatalogItem[] => {
  const data = getResponseData(response);
  const list = Array.isArray(data) ? data : [];
  return list.map(mapCatalogItem);
};

export const getOffersList = (response: any): ICatalogItem[] => {
  const data = getResponseData(response);
  const list = Array.isArray(data) ? data : [];
  return list.map(mapCatalogItem);
};

export const getStatusesList = (response: any): ICatalogItem[] => {
  const data = getResponseData(response);
  const list = Array.isArray(data) ? data : [];
  return list.map(mapCatalogItem);
};
