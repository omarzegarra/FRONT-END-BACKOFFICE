import { BaseResponse } from "@global/global.interface";
import { useQuery } from "@tanstack/react-query";
import { IGenerateCode } from "../interfaces/asset-management.interface";
import { generateCodeManagement } from "../services/asset-management.service";

export const useGenerateCompanyCode = (companyCode?: number) => {
  return useQuery<BaseResponse<IGenerateCode>>({
    queryKey: ['generate-company-code', companyCode],
    queryFn: () => generateCodeManagement(companyCode!),
    enabled: Boolean(companyCode),
    staleTime: 0,
  });
};

