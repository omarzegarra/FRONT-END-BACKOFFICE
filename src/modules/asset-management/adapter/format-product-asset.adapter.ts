import { IProductAssetManagement } from "../interfaces/asset-management.interface";
import { ITypePatrimoniesResponse } from "../modules/active-type/interface/response/type-patrimonies-response.interface";
import { OwnerData } from "../modules/asset-management/interface/asset-management.interface";

export const formatProductAssetAdapter = (asset: IProductAssetManagement[]) => {
  const assetArray = asset.map((item) => {
    return {
      label: item.name,
      value: `${item.code} - ${item.name} - ${item.accountingAccount} - ${item.transactionCode}`,
    };
  });
  console.log("array-base:", assetArray);
  return assetArray;
};

export const formatNewProductAssetAdapter = (asset: ITypePatrimoniesResponse[]) => {
  const assetArray = asset.map((item) => {
    return {
      label: `${item.code} - ${item.typePatrimonyName}`,
      value: `${item.code} - ${item.typePatrimonyName} - ${item.transactionCode} - ${item.accountingAccount}`,
    };
  });
  console.log("array-base:", assetArray);
  return assetArray;
};

export const formatOwnerAssetAdapter = (asset: OwnerData[]) => {
  return asset.map((item) => {
    return {
      label: `${item.code} - ${item.fullName}`,
      value: `${item.code} - ${item.participationPercentage} - ${item.accountingAccount} - ${item.isLegalEntity}`,
    };
  });
};

export const formatOwnersAsset = (text: string) => {
  const owner = text?.split(" - ") ?? [];

  if (owner.length < 4) {
    console.warn("Propietario con formato inválido:", text);
  }

  return {
    code: owner[0]?.trimEnd() ?? "",
    participationPercentage: owner[1]?.trimEnd() ?? "",
    accountingAccount: owner[2]?.trimEnd() ?? "",
    isLegalEntity: owner[3]?.trimEnd() ?? "",
  };
};

export const formatProductAsset = (text: string) => {
  const product = text.split(" - ");
  console.log("array-base:", product);

  return {
    productCode: product[0].trimEnd(),
    productName: product[2].trimEnd(),
    accountingAccount: product[3].trimEnd(),
    transactionCode: product[2].trimEnd()
  };
};
