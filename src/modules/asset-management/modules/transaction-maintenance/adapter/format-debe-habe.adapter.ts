import { ISelectOptionGlobal } from "@global/interface/select.interface";
import {
  IHaberDeberResponse,
  ISubCategoryHaberDeberResponse,
} from "../interface/haber-deber.interface";

export const formatGetDebeHaberAdapter = (
  data: IHaberDeberResponse[]
): ISelectOptionGlobal[] => {
  return data.map((item) => ({
    label: item.categoryName,
    value: item.scta.toString(),
  }));
};

export const formatGetSubCategoryDebeHaberAdapter = (
  data: ISubCategoryHaberDeberResponse[] = []
): ISelectOptionGlobal[] => {
  return data
    .filter(i => i && i.subcategoryCode != null && String(i.subcategoryCode).trim() !== "")
    .map(i => ({
      value: String(i.subcategoryCode),
      label: i.subcategoryName?.trim() ? i.subcategoryName.trim() : String(i.subcategoryCode),
    }))
    .filter((opt, idx, arr) => arr.findIndex(o => o.value === opt.value) === idx);
};

export const formatSplitTypeMovementApapter = (data: string) => {
  const [_, itemMust, accountMust, creditEntry, creditAccount, categoryName] =
    data.split("-");
    console.log({data})
  return {
    itemMust,
    accountMust,
    creditEntry,
    creditAccount,
    categoryName,
  };
};
