import httpClient from "@global/providers/HttpProvider/http.service";
import { ICompaniesList, ICurrencyAssetManagement, IGenerateCode, IProductAssetManagement } from "../interfaces/asset-management.interface";
import { BaseResponse } from "@global/global.interface";
import { OwnerData } from "../modules/asset-management/interface/asset-management.interface";
import { ITypePatrimoniesResponse } from "../modules/active-type/interface/response/type-patrimonies-response.interface";

export const getProductListAssetManagement = (): Promise<BaseResponse<IProductAssetManagement[]>> => {
	return httpClient("asset/list", {
		method: "get",
	});
};

export const getNewTypePatrimonies = async (): Promise<
  BaseResponse<ITypePatrimoniesResponse[]>
> => {
  return httpClient("type-asset/list", {
	method: "get",
  });
};

export const getCompaniesListAssetManagementByUser = (userCode: number): Promise<BaseResponse<ICompaniesList[]>> => {
	return httpClient(`companies/companies-by-user?userCode=${userCode}`, {
		method: "get",
	});
};

export const generateCodeManagement = (companyCode: number): Promise<BaseResponse<IGenerateCode>> => {
	return httpClient(`companies/generate-code?companyCode=${companyCode}`, {
		method: "get",
	});
};

export const getCurrenciesListAssetManagement = (): Promise<BaseResponse<ICurrencyAssetManagement[]>> => {
	return httpClient("currencies/list", {
		method: "get",
	});
};

export const getOwnersListAssetManagement = (): Promise<BaseResponse<OwnerData[]>> => {
	return httpClient("asset-owner", {
		method: "get",
	});
};

export const searchOwnersAssetManagement = (ownerCode: string): Promise<BaseResponse<OwnerData[]>> => {
	return httpClient("asset-owner/search", {
		method: "post",
		body: { ownerCode },
	});
};