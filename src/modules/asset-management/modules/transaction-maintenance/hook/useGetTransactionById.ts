import { useQuery } from "@tanstack/react-query";
import { getTransactionById } from "../services/transaction.service";
import { useTransaction } from "../provider/TransactionProvider";
import { formatTransactionAdapter } from "../adapter/format-transaction.adapter";

export const useGetTransactionById = () => {
  const { transaction } = useTransaction();

  const { data: dataTransaction, isFetching: isFetchingTransaction } = useQuery(
    {
      queryKey: ["transactionById", {transaction}],
      queryFn: async () => {
        const response = await getTransactionById(String(transaction.id));
        const data = formatTransactionAdapter(response.data);
        return data;
      },
      initialData: null,
      enabled: !!transaction,
    }
  );

  return {
    dataTransaction,
    isFetchingTransaction,
  };
};
