import { useQuery } from "@tanstack/react-query";
import { getTransactions } from "../services/transaction.service";
import { formatGetTransactionsAdapter } from "../adapter/format-get-transactions.adapter";

export const useGetTransactions = () => {
  const { data: dataTransactions, isFetching: isFetchingTransactions } =
    useQuery({
      queryKey: ["transactions"],
      queryFn: async () => {
        const response = await getTransactions();
        const data = formatGetTransactionsAdapter(response.data);
        return data;
      },
      initialData: [],
    });

  return {
    dataTransactions,
    isFetchingTransactions,
  };
};
