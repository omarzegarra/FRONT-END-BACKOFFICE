import {
  ITransaction,
  ITransactionResponse,
} from "../interface/transaction-interface";

export const formatGetTransactionsAdapter = (
  transactions: ITransactionResponse[]
): ITransaction[] => {
  return transactions.map((transaction) => ({
    id: transaction.id,
    status: transaction.status,
    productCode: transaction.productCode,
    titleAccount: transaction.titleAccount,
    currencyIso: transaction.currencyIso,
    typeBienName: transaction.typeBienName,
    accountingAccount: transaction.accountingAccount,
    typeMovementDescription: transaction.typeMovementDescription,
    entryDate: transaction.entryDate,
    transactionCode: transaction.transactionCode,
  }));
};
