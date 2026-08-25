import { ASSET_DETAILS_COLUMNS } from "../const/columns.const";

export const formatDetailAssetAdapter = (asset: any) => {
  if (!asset) return [];

  return ASSET_DETAILS_COLUMNS
    .filter((column) => {
      const value = asset[column.key];

      if (value === null || value === undefined) return false;
      if (typeof value === "string" && value.trim() === "") return false;

      return true;
    })
    .map((column) => ({
      label: column.label,
      value: asset[column.key],
    }));
};
