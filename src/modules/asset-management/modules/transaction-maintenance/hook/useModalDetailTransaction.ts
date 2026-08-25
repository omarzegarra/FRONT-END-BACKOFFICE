import { useMutation, useQuery } from "@tanstack/react-query";
import { useTransaction } from "../provider/TransactionProvider";
import { getTransactionById } from "../services/transaction.service";
import { formatDetailTransactionAdapter } from "../adapter/format-transaction.adapter";

export const useModalDetailTransaction = () => {
  const { openModalTransaction, closeModalDetailTransaction, transaction } = useTransaction();

  const handleOpenModalTransaction = () => {
    closeModalDetailTransaction();
    openModalTransaction();
  };

  const { data: detailTransaction, isFetching } = useQuery({
    queryKey: ["trasaction-detail", { id: transaction.id }],
    queryFn: async () => {
      const response = await getTransactionById(String(transaction.id));
      const data = formatDetailTransactionAdapter(response.data);
      return data;
    },
    initialData: null,
    enabled: !!transaction.id,
  })

  return {
    handleOpenModalTransaction,
    detailTransaction,
    isFetching,
  };
};
