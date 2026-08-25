import { formatProductAsset } from "modules/asset-management/adapter/format-product-asset.adapter";
import { ITypePatrimoniesResponse } from "../interface/response/type-patrimonies-response.interface";
import { ITypePatrimonies } from "../interface/type-patrimonies.interface";
import { ActiveTypeSchema } from "../schemas/active-type.schema";

export const formatGetTypePatrimoniesAdapter = (
  data: ITypePatrimoniesResponse[]
): ITypePatrimonies[] => {
  return data.map((item) => ({
    code: item.code,
    patrimonyName: item.typePatrimonyName,
    patrimonyDescription: item.typePatrimonyDescription,
    percentageDepreciate: String(item.percentageDepreciate),
    accountingAccount: item.accountingAccount,
    transactionCode: String(item.transactionCode),
  }));
};

export const formatGetTypePatrimonyByIdAdapter = (
  data: ITypePatrimoniesResponse
): ITypePatrimonies => {
  return {
    code: data.code,
    accountingAccount: data.accountingAccount,
    patrimonyDescription: data.typePatrimonyDescription,
    patrimonyName: data.typePatrimonyName,
    percentageDepreciate: String(data.percentageDepreciate),
    transactionCode: String(data.transactionCode),
  };
};

export const formatRegisterPatrimony = (
  data: ActiveTypeSchema
): ITypePatrimoniesResponse => {

  const assetData = formatProductAsset(data.assetCode);

  return {
    code: assetData.productCode,
    typePatrimonyName: assetData.productName,
    typePatrimonyDescription: data.description,
    percentageDepreciate: Number(data.depreciationPercentage),
    accountingAccount: assetData.accountingAccount,
    transactionCode: Number(assetData.transactionCode),
  };
};
