"use client";

import { HeaderTransaction } from "./components/HeaderTransaction";
import { ModalDeleteTransaction } from "./components/ModalDeleteTransaction";
import { ModalDetailTransaction } from "./components/ModalDetailTransaction";
import { ModalTransaction } from "./components/ModalTransaction/ModalTransaction";
import { TableTransaction } from "./components/Table/TableTransaction";
import { useTransactionMaintenance } from "./useTransactionMaintenance";

export const TransactionMaintenance = () => {
  const {
    closeModalTransaction,
    isOpenmodalTransaction,
    isOpenDetailTransaction,
    closeModalDetailTransaction,
    isOpenDeleteTransaction,
    closeModalDeleteTransaction,
    dataTransactions,
    isFetchingTransactions,
    handleDeleteTransaction
  } = useTransactionMaintenance();

  return (
    <>
      {isOpenmodalTransaction && (
        <ModalTransaction
          isOpen={isOpenmodalTransaction}
          onClose={closeModalTransaction}
        />
      )}
      {isOpenDetailTransaction && (
        <ModalDetailTransaction
          isOpen={isOpenDetailTransaction}
          onClose={closeModalDetailTransaction}
        />
      )}
      {isOpenDeleteTransaction && (
        <ModalDeleteTransaction
          isOpen={isOpenDeleteTransaction}
          onClose={closeModalDeleteTransaction}
          handleDeleteTransaction={handleDeleteTransaction}
        />
      )}
      <div className="flex flex-col gap-4">
        <HeaderTransaction />
        {
          isFetchingTransactions ? (
            <div className="animate-pulse bg-gray-200 w-full h-52"/>
          ) : (
            <TableTransaction data={dataTransactions} />
          )
        }
      </div>
    </>
  );
};
