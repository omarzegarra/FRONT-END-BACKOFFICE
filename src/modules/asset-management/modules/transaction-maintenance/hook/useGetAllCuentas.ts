import { useQuery } from "@tanstack/react-query";
import {
  formatGetDebeHaberAdapter,
  formatSplitTypeMovementApapter,
} from "../adapter/format-debe-habe.adapter";
import {
  getAllHaberDebe,
  searchAccountCategories,
} from "../services/transaction.service";

export const useGetAllCuentas = (watchHighOrLow: string, searchTerm?: string) => {
  const { data: dataDebe, isFetching: isFetchingDebe } = useQuery({
    queryKey: ["all-Debe", { watchHighOrLow }],
    queryFn: async () => {
      const parsed = formatSplitTypeMovementApapter(watchHighOrLow);
      const { itemMust, accountMust } = parsed;
      const response = await getAllHaberDebe(itemMust, accountMust);
      const formatData = formatGetDebeHaberAdapter(response.data);
      return formatData;
    },
    initialData: [],
    enabled: !!watchHighOrLow,
  });

  const { data: dataHaber, isFetching: isFetchingHaber } = useQuery({
    queryKey: ["all-Haber", { watchHighOrLow }],
    queryFn: async () => {
      const { creditAccount, creditEntry } =
        formatSplitTypeMovementApapter(watchHighOrLow);
      const response = await getAllHaberDebe(creditEntry, creditAccount);
      const formatData = formatGetDebeHaberAdapter(response.data);
      return formatData;
    },
    initialData: [],
    enabled: !!watchHighOrLow,
  });

  const { data: dataSearchCategories = [], isFetching: isFetchingSearch } = useQuery({
    queryKey: ["account-categories-search", searchTerm],
    queryFn: async () => {
      if (!searchTerm || searchTerm.trim().length < 2) return [];
      const response = await searchAccountCategories(searchTerm.trim());
      return response.data || [];
    },
    enabled: !!searchTerm && searchTerm.trim().length >= 2,
  });

  return {
    dataDebe,
    isFetchingDebe,

    dataHaber,
    isFetchingHaber,

    dataSearchCategories,
    isFetchingSearch,
  };
};
