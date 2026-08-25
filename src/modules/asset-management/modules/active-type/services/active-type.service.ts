import { BaseResponse } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { ITypePatrimoniesResponse } from "../interface/response/type-patrimonies-response.interface";

export const getTypePatrimonies = async (): Promise<
  BaseResponse<ITypePatrimoniesResponse[]>
> => {
  return httpClient("type-asset/list", {
    method: "get",
  });
};

export const getTypePatrimoniesById = async (
  id: string
): Promise<BaseResponse<ITypePatrimoniesResponse>> => {
  return httpClient(`type-asset/${id}`, {
    method: "get",
  });
};

export const createTypePatrimonies = async (
  body: ITypePatrimoniesResponse
): Promise<BaseResponse> => {
  return httpClient("type-asset/register", {
    method: "post",
    body,
  });
};

export const updateTypePatrimony = async (
  body: ITypePatrimoniesResponse,
): Promise<BaseResponse> => {
  return httpClient(`type-asset/update`, {
    method: "put",
    body,
  });
};

export const deleteTypePatrimony = async (
  id: string
): Promise<BaseResponse> => {
  return httpClient(`type-asset/${id}`, {
    method: "delete",
  });
};