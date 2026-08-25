import { useDeleteTransaction } from "../hook/useDeleteTransaction";
import { useGetTransactions } from "../hook/useGetTransactions";
import { useTransaction } from "../provider/TransactionProvider";

export const useTransactionMaintenance = () => {
  const {
    closeModalTransaction,
    isOpenmodalTransaction,
    isOpenDetailTransaction,
    closeModalDetailTransaction,
    isOpenDeleteTransaction,
    closeModalDeleteTransaction,
    setTransaction,
    transaction
  } = useTransaction();

  const { dataTransactions, isFetchingTransactions } = useGetTransactions();

  const { onDeleteTransaction } = useDeleteTransaction();

  const handleDeleteTransaction = async() => {
    await onDeleteTransaction(String(transaction.id)).then(() => {
      closeModalDeleteTransaction();
      setTransaction(null);
    })
  }

  return {
    closeModalTransaction,
    isOpenmodalTransaction,
    isOpenDetailTransaction,
    closeModalDetailTransaction,
    isOpenDeleteTransaction,
    closeModalDeleteTransaction,
    dataTransactions,
    isFetchingTransactions,
    handleDeleteTransaction
  };
};
