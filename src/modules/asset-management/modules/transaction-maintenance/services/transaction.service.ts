import { BaseResponse } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import {
  IRegisterTransactionRequest,
  ItransactionByIdResponse,
  ITransactionResponse,
} from "../interface/transaction-interface";
import { ITypeMovementResponse } from "../interface/type-movement.interface";
import { IAccountCategoriesResponse } from "../interface/account-categories.interface";
import {
  IHaberDeberResponse,
  ISubCategoryHaberDeberResponse,
} from "../interface/haber-deber.interface";

export const getTransactions = (): Promise<
  BaseResponse<ITransactionResponse[]>
> => {
  return httpClient("/account-transaction/list", {
    method: "get",
  });
};

export const getTransactionById = (
  id: string
): Promise<BaseResponse<ItransactionByIdResponse>> => {
  return httpClient(`/account-transaction/${id}`, {
    method: "get",
  });
};

export const getTypeMovements = (): Promise<
  BaseResponse<ITypeMovementResponse[]>
> => {
  return httpClient("type-movement/list", {
    method: "get",
  });
};

export const deleteTransaction = (id: string): Promise<BaseResponse> => {
  return httpClient(`account-transaction/delete/${id}`, {
    method: "delete",
  });
};

export const getAccountsCategories = (): Promise<
  BaseResponse<IAccountCategoriesResponse[]>
> => {
  return httpClient("/account-plan/category", {
    method: "get",
  });
};

export const registerTransaction = (
  body: IRegisterTransactionRequest
): Promise<BaseResponse> => {
  return httpClient("/account-transaction/register", {
    method: "post",
    body,
  });
};

export const updateTransaction = (
  id: number,
  body: IRegisterTransactionRequest
): Promise<BaseResponse> => {
  return httpClient(`account-transaction/update/${id}`, {
    method: "put",
    body,
  });
};

export const getAllHaberDebe = ( 
  item: string,
  account: string
): Promise<BaseResponse<IHaberDeberResponse[]>> => {
  return httpClient(
    `account-plan/category/list?rubro=${item}&cuenta=${account}`,
    {
      method: "get",
    }
  );
};

export const getSubCategoryByHaberDebe = ({
  account,
  rubro,
  scta,
}: {
  rubro: string;
  account: string;
  scta: string;
}): Promise<BaseResponse<ISubCategoryHaberDeberResponse[]>> => {
  return httpClient(
    `account-plan/sub-category/by-category/list?scta=${scta}&rubro=${rubro}&cuenta=${account}`,
    {
      method: "get",
    }
  );
};

export const searchAccountCategories = (
  search: string
): Promise<BaseResponse<IAccountCategoriesResponse[]>> => {
  return httpClient(`/account-plan/category/search?search=${encodeURIComponent(search)}`, {
    method: "get",
  });
};
