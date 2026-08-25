import { TransactionFormSchema } from "../schema/transaction.schema";

export const COLUMNS_TABLE_TRANSACTION = [
  {
    id: "highOrLow",
    label: "Tipo de Transacción",
    with: "300px",
  },
  {
    id: "codeProperty",
    label: "Código del bien",
    with: "300px",
  },
  
  {
    id: "accountingAccount",
    label: "Cuenta contable",
    with: "300px",
  },
  {
    id: "actions",
    label: "Acciones",
    with: "300px",
  },
];

export const DEFAULT_VALUES_TRANSACTION: TransactionFormSchema = {
  highOrLow: "",
  codeProperty: "",
  currency: "",
  propertyType: "",
  accountingAccount: "",
  obligation: [
    {
      value: "",
      option: "",
    },
  ],
  credit: [
    {
      value: "",
      option: "",
    },
  ],
};
