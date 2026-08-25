import {
  IEntryResponse,
  IRegisterTransactionRequest,
  ItransactionById,
  ItransactionByIdResponse,
} from "../interface/transaction-interface";
import { TransactionFormSchema } from "../schema/transaction.schema";
import { formatSplitTypeMovementApapter } from "./format-debe-habe.adapter";

export const formatTransactionAdapter = (
  tx: ItransactionByIdResponse
): TransactionFormSchema => {
  const entries = Array.isArray(tx.entries) ? tx.entries : [];

  const debe  = entries.filter(e => e.movementType === "DEBE");
  const haber = entries.filter(e => e.movementType === "HABER");

  const firstDebe  = debe[0];
  const firstHaber = haber[0];

  const rubroDebe   = String(firstDebe?.rubro  ?? firstHaber?.rubro  ?? "");
  const cuentaDebe  = String(firstDebe?.cuenta ?? firstHaber?.cuenta ?? "");
  const rubroHaber  = String(firstHaber?.rubro ?? firstDebe?.rubro  ?? "");
  const cuentaHaber = String(firstHaber?.cuenta?? firstDebe?.cuenta ?? "");

  const highOrLow = `${tx.statusId}-${rubroDebe}-${cuentaDebe}-${rubroHaber}-${cuentaHaber}-${tx.status}`;

  const toRow = (it?: IEntryResponse) => ({
    value: String(it?.categoryScta ?? ""),
    option: String(it?.subcategoryCode ?? ""),
  });

  const obligation = debe.length ? debe.map(toRow) : [{ value: "", option: "" }];
  const credit     = haber.length ? haber.map(toRow) : [{ value: "", option: "" }];

  return {
    highOrLow,
    codeProperty: `${tx.productCode} - ${tx.productCode} - ${tx.productName} - ${tx.accountingAccount} - ${tx.assetTransactionCode}`,
    currency: tx.currencyIso,
    propertyType: tx.typeBien,
    accountingAccount: tx.accountingAccount,
    obligation,
    credit,
  };
};


export const formatSchemaToRegisterTransaction = (
  data: TransactionFormSchema,
  customerCode: string
): IRegisterTransactionRequest => {
  const dataOB = data.obligation.map((ob) => ({
    subcategoryCode: ob.option,
    movementTypeId: 1,
  }));

  const dataCR = data.credit.map((cr) => ({
    subcategoryCode: cr.option,
    movementTypeId: 2,
  }));
  const { categoryName } = formatSplitTypeMovementApapter(data.highOrLow);

  const currentDate = new Date().toISOString().split("T")[0];

  return {
    entries: [...dataOB, ...dataCR],
    currencyIso: data.currency,
    entryDate: currentDate,
    productCode: data.codeProperty.split("-")[0].trim(),
    status: categoryName,
    typeBienId: 1,
    userCode: customerCode,
  };
};

export const formatDetailTransactionAdapter = (
  transaction: ItransactionByIdResponse
): TransactionFormSchema => {
  const itemAccountDebe = transaction.entries.filter(
    (item) => item.movementType === "DEBE"
  );
  const itemAccountHaber = transaction.entries.filter(
    (item) => item.movementType === "HABER"
  );

  return {
    highOrLow: transaction.status,
    codeProperty: `${transaction.productCode}-${transaction.productName}`,
    currency: transaction.currencyIso,
    propertyType: transaction.typeBien,
    accountingAccount: transaction.accountingAccount,
    obligation: itemAccountDebe.map((item) => ({
      value: item.categoryName,
      option: item.subcategoryName,
      code: item.subcategoryCode
    })),
    credit: itemAccountHaber.map((item) => ({
      value: item.categoryName,
      option: item.subcategoryName,
      code: item.subcategoryCode
    })),
  };
};
