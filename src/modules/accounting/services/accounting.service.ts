import httpClient from "@global/providers/HttpProvider/http.service";
import { CompareSIREResponse, GenerateCompareSIRE } from "../interfaces/request/accounting.interface";
import { BaseResponse } from "@global/global.interface";
import { ITimelineRequest } from "../interfaces/request/timeline.intercace";
import { ITimelineTableResponse } from "../interfaces/response/timeline-table.interface";

export const generateCompareSIRE = (
  body: GenerateCompareSIRE
): Promise<CompareSIREResponse> => {
  return httpClient("contabilidad/sunat/compararReportesSire", {
    method: "post",
    body,
  });
};

export const uploadTIR = (body: FormData): Promise<BaseResponse<{ fecha: string }>> => {
  return httpClient("reportes/tir/cargar-tir", {
    method: "post",
    body,
    config: {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  });
};

export const getTimeLine = ({
  date,
  page = "1",
  size = "10",
}: ITimelineRequest): Promise<BaseResponse<ITimelineTableResponse>> => {
  return httpClient(`reportes/tir/cronograma?page=${page}&size=${size}`, {
    method: "post",
    body: {
      fecha: date,
    },
  });
};
