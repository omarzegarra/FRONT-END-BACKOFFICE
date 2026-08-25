import { useQuery } from "@tanstack/react-query";
import { getSubCategoryByHaberDebe } from "../services/transaction.service";
import { formatGetSubCategoryDebeHaberAdapter, formatSplitTypeMovementApapter } from "../adapter/format-debe-habe.adapter";

interface IGetSubCategoriesDebeHaber {
  type: "DEBE" | "HABER";
  scta: string;
  movementValue: string;
  account: string;
  rubro: string;
}

export const useGetSubCategoriesDebeHaber = ({
  type,
  scta,
  movementValue,
  account,
  rubro
}: IGetSubCategoriesDebeHaber) => {
  const { data, isFetching } = useQuery({
    queryKey: ["subCategoriesDebeHaber", { type, scta, movementValue }],
    queryFn: async () => {
      const { creditAccount, creditEntry, accountMust, itemMust } = formatSplitTypeMovementApapter(movementValue);
      const response = await getSubCategoryByHaberDebe({
        scta,
        rubro: rubro,
        account: account
      });
      const data = formatGetSubCategoryDebeHaberAdapter(response.data);
      return data;
    },
    enabled: !!scta && !!movementValue,
    initialData: [],
  });

  return {
    dataSubCategories: data,
    isFetchingSubCategories: isFetching,
  };
};
