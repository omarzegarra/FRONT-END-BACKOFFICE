import { useQuery } from "@tanstack/react-query";
import {
  formatGetDebeHaberAdapter,
  formatSplitTypeMovementApapter,
} from "../adapter/format-debe-habe.adapter";
import { getAllHaberDebe } from "../services/transaction.service";

export const useGetAllDebeHaber = (watchHighOrLow: string) => {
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

  return {
    dataDebe,
    isFetchingDebe,
    dataHaber,
    isFetchingHaber,
  };
};
