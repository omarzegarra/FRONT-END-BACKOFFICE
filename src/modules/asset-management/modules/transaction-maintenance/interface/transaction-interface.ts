export interface ITransactionResponse {
  id: number;
  status: string;
  productCode: string;
  titleAccount: string;
  currencyIso: string;
  typeBienName: string;
  accountingAccount: string;
  typeMovementDescription: string;
  entryDate: string;
  transactionCode: string;
}

export interface ITransaction {
  id: number;
  status: string;
  productCode: string;
  titleAccount: string;
  currencyIso: string;
  typeBienName: string;
  accountingAccount: string;
  typeMovementDescription: string;
  entryDate: string;
  transactionCode: string;
}

export interface ItransactionByIdResponse {
  id: number;
  status: string;
  statusId: number;
  productCode: string;
  productName: string;
  typeBienName: string;
  accountingAccount: string;
  currencyIso: string;
  typeBienId: number;
  typeBien: string;
  typeMovementAbbreviation: string;
  typeMovementId: number;
  entryDate: string;
  transactionCode: number;
  assetTransactionCode:number;
  entries: IEntryResponse[];
}

export interface ItransactionById {
  id: number;
  status: string;
  productCode: string;
  productName: string;
  typeBienName: string;
  accountingAccount: string;
  currencyIso: string;
  typeBienId: number;
  typeMovementAbbreviation: string;
  typeMovementId: number;
  entryDate: string;
  transactionCode: number;
  entries: IEntry[];
}

export interface IEntryResponse {
  id: number;
  movementType: string;
  categoryCode: string;
  categoryName: string;
  categoryScta: number;
  subcategoryCode: string;
  subcategoryName: string;
  rubro: string;
  cuenta: string;
}

export interface IEntry {
  id: number;
  movementType: string;
  categoryCode: null | string;
  categoryName: null | string;
  categoryScta: null | number;
  subcategoryCode: null | string;
  subcategoryName: null | string;
}

export interface MovementEntryRequest {
  subcategoryCode: string;
  movementTypeId: number;
}

export interface IRegisterTransactionRequest {
  entries: MovementEntryRequest[];
  status: string;
  productCode: string;
  currencyIso: string;
  typeBienId: number;
  entryDate: string;
  userCode: string;
}
