import { BaseResponse } from "@global/global.interface";
import { IChargeAllocationReversalResponse, IExchangeDifferenceReversalResponse } from "../interface/accounting-entries.interface";
import httpClient from "@global/providers/HttpProvider/http.service";

export const processExchangeAdjustmentReversal = (
  params: { companyCode: number },
  body: {
    year: number;
    month: number;
    day: number;
    confirmReversal: boolean;
    period: string;
  }
): Promise<BaseResponse<IExchangeDifferenceReversalResponse>> => {

  const { companyCode } = params;

  return httpClient(
    `/account-closure/exhange-difference-adjustment/reversal/process?codEmp=${companyCode}`,
    {
      method: "post",
      body,
    }
  );
};

export const processChargeAllocationReversal = (
  params: { companyCode: number },
  body: {
    year: number;
    month: number;
    day: number;
    confirmReversal: boolean;
    period: string;
  }
): Promise<BaseResponse<IChargeAllocationReversalResponse>> => {

  const { companyCode } = params;

  return httpClient(
    `/account-closure/charge-allocation/reversal/process?codEmp=${companyCode}`,
    {
      method: "post",
      body,
    }
  );
};