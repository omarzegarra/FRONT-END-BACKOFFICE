import httpClient from "@global/providers/HttpProvider/http.service";
import { IMPORTANT_FACTS_API } from "../const";
import {
  IGetImportantFactsRequest,
  IExportImportantFactsExcelRequest,
  IGetFondosRequest,
  IGetFondosListRequest,
  IGetFundsWithoutHdiRequest,
  IAssignMessageWithoutHdiRequest,
  ISaveImportantFactsRequest,
  IDeleteImportantFactRequest,
  IApproveImportantFactRequest,
  IPublishResponse,
  IGetYearsResponse,
  IGetMonthsResponse,
  IGetStatusesResponse,
  IGetOffersResponse,
  IGetFundsByOfferResponse,
  IGetImportantFactsResponse,
  IGetFondosViewResponse,
  IGetFondosResponse,
  IGetFundsWithoutHdiResponse,
  IAssignMessageWithoutHdiResponse,
  ISaveImportantFactsResponse,
  IDeleteImportantFactResponse,
  IApproveImportantFactResponse,
} from "../interfaces/important-facts.interface";

export const getYears = (): Promise<IGetYearsResponse> =>
  httpClient<IGetYearsResponse>(IMPORTANT_FACTS_API.YEARS, { method: "get" });

export const getMonths = (): Promise<IGetMonthsResponse> =>
  httpClient<IGetMonthsResponse>(IMPORTANT_FACTS_API.MONTHS, { method: "get" });

export const getStatuses = (): Promise<IGetStatusesResponse> =>
  httpClient<IGetStatusesResponse>(IMPORTANT_FACTS_API.STATUSES, { method: "get" });

export const getOffers = (): Promise<IGetOffersResponse> =>
  httpClient<IGetOffersResponse>(IMPORTANT_FACTS_API.OFFERS, { method: "get" });

export const getFundsByOffer = (oferta: string): Promise<IGetFundsByOfferResponse> =>
  httpClient<IGetFundsByOfferResponse>(
    `${IMPORTANT_FACTS_API.FUNDS_BY_OFFER}?offer=${encodeURIComponent(oferta ?? "")}`,
    { method: "get" },
  );

export const getImportantFacts = (body: IGetImportantFactsRequest): Promise<IGetImportantFactsResponse> =>
  httpClient<IGetImportantFactsResponse>(IMPORTANT_FACTS_API.LIST_GENERAL, {
    method: "post",
    body,
  });

export const exportImportantFactsExcel = (
  params: IExportImportantFactsExcelRequest,
): Promise<{ data: Blob; headers: Record<string, string> }> =>
  httpClient(IMPORTANT_FACTS_API.EXPORT_EXCEL, {
    method: "get",
    params,
    config: { responseType: "blob" },
    expectedType: "Blob",
  });

export const publishImportantFact = (params: {
  idRegistro: number | string;
  estado: string;
  usuarioAudit: string;
}): Promise<IPublishResponse> =>
  httpClient<IPublishResponse>(IMPORTANT_FACTS_API.PUBLISH, {
    method: "post",
    body: params,
  });

export const getFundsListView = (
  idRegistro: number | string,
  tipo: string,
  page?: number,
  size?: number,
): Promise<IGetFondosViewResponse> =>
  httpClient<IGetFondosViewResponse>(IMPORTANT_FACTS_API.FUNDS_VIEW, {
    method: "post",
    body: {
      idRegistro: Number(idRegistro),
      tipo,
    },
    params: {
      ...(Number.isFinite(Number(page)) ? { page: Number(page) } : {}),
      ...(Number.isFinite(Number(size)) ? { size: Number(size) } : {}),
    },
  });

export const getAllFundsListView = async (
  idRegistro: number | string,
  tipo: string,
): Promise<IGetFondosViewResponse> => {
  const firstResponse = await getFundsListView(idRegistro, tipo);
  const content = Array.isArray(firstResponse?.data?.content) ? firstResponse.data.content : [];
  const totalElements = Number(firstResponse?.data?.totalElements ?? content.length);

  if (totalElements > content.length) {
    return getFundsListView(idRegistro, tipo, 1, totalElements);
  }

  return firstResponse;
};

export const getFondosView = (params: IGetFondosRequest): Promise<IGetFondosViewResponse> =>
  httpClient<IGetFondosViewResponse>(IMPORTANT_FACTS_API.FUNDS_VIEW, {
    method: "post",
    body: {
      idRecord: params.idRecord,
      type: params.type,
    },
    params: {
      ...(Number.isFinite(Number(params.page)) ? { page: Number(params.page) } : {}),
      ...(Number.isFinite(Number(params.size)) ? { size: Number(params.size) } : {}),
    },
  });

export const getAllFondosView = async (
  params: Pick<IGetFondosRequest, "idRecord" | "type">,
): Promise<IGetFondosViewResponse> => {
  const firstResponse = await getFondosView(params);
  const content = Array.isArray(firstResponse?.data?.content) ? firstResponse.data.content : [];
  const totalElements = Number(firstResponse?.data?.totalElements ?? content.length);

  if (totalElements > content.length) {
    return getFondosView({
      ...params,
      page: 1,
      size: totalElements,
    });
  }

  return firstResponse;
};

export function getFondos(page: number, size: number): Promise<IGetFondosResponse>;
export function getFondos(params: IGetFondosListRequest): Promise<IGetFondosResponse>;
export function getFondos(
  arg1: number | IGetFondosListRequest,
  arg2?: number,
): Promise<IGetFondosResponse> {
  const page = typeof arg1 === "number"
    ? (Number.isFinite(Number(arg1)) ? Number(arg1) : 1)
    : (Number.isFinite(Number(arg1?.page)) ? Number(arg1.page) : 1);
  const size = typeof arg1 === "number"
    ? (Number.isFinite(Number(arg2)) ? Number(arg2) : 10)
    : (Number.isFinite(Number(arg1?.size)) ? Number(arg1.size) : 10);

  return httpClient<IGetFondosResponse>(`${IMPORTANT_FACTS_API.FUNDS_LIST}?page=${page}&size=${size}`, {
    method: "get",
  });
}

// Alias de compatibilidad temporal
export const getFondosPaginated = getFondos;


export const getFundsWithoutHdiListView = (
  params: IGetFundsWithoutHdiRequest,
): Promise<IGetFundsWithoutHdiResponse> =>
  httpClient<IGetFundsWithoutHdiResponse>(IMPORTANT_FACTS_API.FUNDS_WITHOUT_HDI, {
    method: "post",
    body: {
      period: params.period,
    },
    params: {
      ...(Number.isFinite(Number(params.page)) ? { page: Number(params.page) } : {}),
      ...(Number.isFinite(Number(params.size)) ? { size: Number(params.size) } : {}),
    },
  });

export const getAllFundsWithoutHdiListView = async (
  params: IGetFundsWithoutHdiRequest,
): Promise<IGetFundsWithoutHdiResponse> => {
  const firstResponse = await getFundsWithoutHdiListView(params);
  const content = Array.isArray((firstResponse?.data as any)?.content)
    ? (firstResponse.data as any).content
    : [];
  const totalElements = Number((firstResponse?.data as any)?.totalElements ?? content.length);

  if (totalElements > content.length) {
    return getFundsWithoutHdiListView({
      ...params,
      page: 1,
      size: totalElements,
    });
  }

  return firstResponse;
};

export const assignMessageWithoutHdiToFondoView = (
  params: IAssignMessageWithoutHdiRequest,
): Promise<IAssignMessageWithoutHdiResponse> =>
  httpClient<IAssignMessageWithoutHdiResponse>(IMPORTANT_FACTS_API.ASSIGN_MESSAGE_WITHOUT_HDI, {
    method: "post",
    body: params,
  });

export const saveImportantFacts = (
  params: ISaveImportantFactsRequest,
): Promise<ISaveImportantFactsResponse> =>
  httpClient<ISaveImportantFactsResponse>(IMPORTANT_FACTS_API.SAVE_IMPORTANT_FACTS, {
    method: "post",
    body: params,
  });

export const deleteImportantFact = (
  params: IDeleteImportantFactRequest,
): Promise<IDeleteImportantFactResponse> =>
  httpClient<IDeleteImportantFactResponse>(IMPORTANT_FACTS_API.DELETE_IMPORTANT_FACTS, {
    method: "post",
    body: params,
  });

export const approveImportantFact = (
  params: IApproveImportantFactRequest,
): Promise<IApproveImportantFactResponse> =>
  httpClient<IApproveImportantFactResponse>(IMPORTANT_FACTS_API.APPROVE_IMPORTANT_FACTS, {
    method: "post",
    body: params,
  });
