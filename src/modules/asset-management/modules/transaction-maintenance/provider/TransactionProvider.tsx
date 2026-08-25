import { useModal } from "@global/hooks/useModal";
import { createContext, useContext, useState } from "react";
import { ITransaction } from "../interface/transaction-interface";

interface TransactionContextType {
  isOpenmodalTransaction: boolean;
  openModalTransaction: () => void;
  closeModalTransaction: () => void;
  transaction: ITransaction | null;
  setTransaction: (transaction: ITransaction | null) => void;
  isOpenDetailTransaction: boolean;
  openModalDetailTransaction: () => void;
  closeModalDetailTransaction: () => void;
  isOpenDeleteTransaction: boolean;
  openModalDeleteTransaction: () => void;
  closeModalDeleteTransaction: () => void;
}

const TransactionContext = createContext<TransactionContextType | null>(null);

export const TransactionProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const modalTransaction = useModal();
  const modalDetailTransaction = useModal();
  const modalDeleteTransaction = useModal();
  const [transaction, setTransaction] = useState<ITransaction | null>(null);
  return (
    <TransactionContext.Provider
      value={{
        openModalTransaction: modalTransaction.openModal,
        closeModalTransaction: modalTransaction.closeModal,
        isOpenmodalTransaction: modalTransaction.open,
        transaction,
        setTransaction,
        openModalDetailTransaction: modalDetailTransaction.openModal,
        closeModalDetailTransaction: modalDetailTransaction.closeModal,
        isOpenDetailTransaction: modalDetailTransaction.open,
        openModalDeleteTransaction: modalDeleteTransaction.openModal,
        closeModalDeleteTransaction: modalDeleteTransaction.closeModal,
        isOpenDeleteTransaction: modalDeleteTransaction.open,
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
};

export const useTransaction = (): TransactionContextType => {
  const context = useContext(TransactionContext);
  if (!context) {
    throw new Error("useTransaction must be used within a TransactionProvider");
  }
  return context;
};
