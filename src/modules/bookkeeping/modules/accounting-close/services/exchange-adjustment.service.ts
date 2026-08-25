import { BaseResponse } from "@global/global.interface";
import { ExchangeAdjustmentJobResponse, ExchangeAdjustmentRequest } from "../interface/accounting-close.interface";
import httpClient from "@global/providers/HttpProvider/http.service";

export const getExchangeAdjustmentJobStatus = (
  jobId: string
): Promise<BaseResponse<ExchangeAdjustmentJobResponse>> => {
  return httpClient(
    `/account-closure/exhange-difference-adjustment/job/${jobId}`,
    {
      method: "get",
    }
  );
};

export const processExchangeAdjustment = (
  body: ExchangeAdjustmentRequest
): Promise<BaseResponse<ExchangeAdjustmentJobResponse>> => {
  return httpClient(
    `/account-closure/exhange-difference-adjustment/process`,
    {
      method: "post",
      body,
    }
  );
};