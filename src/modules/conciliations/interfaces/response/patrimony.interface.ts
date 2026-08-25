import { BaseResponse } from "@global/global.interface";

export interface IGetPatrimonyData {
  libreria: string;
  empresa: string;
  fechaDesde: string;
  fechaHasta: string;
  codigo: string;
}

export type IGetPatrimoniesResponse = BaseResponse<IGetPatrimonyData[]>;

export interface AccountPatrimonyData {
  ccuenta: string;
  ncuenta: string;
  configuracion: string;
  ultCarga: string;
  cbco20: string;
  file: string;
  ccta20: string;
  ccon20: string;
  tmon20: string;
  tcta20: string;
  cargaOk: string;
  nlar20: string;
  moneda: string;
}

export interface IAccountPatrimonyData {
  library: string;
  company: string;
  startDate: string;
  endDate: string;
  code: string;
  accountCode: string;
  accountName: string;
  configuration: string;
  lastLoad: string;
  cbco20: string;
  file: string;
  ccta20: string;
  ccon20: string;
  tmon20: string;
  tcta20: string;
  loadOk: string;
  nlar20: string;
  currency: string;
}

export interface PaginationSort {
  direction: "ASC" | "DESC";
  property: string;
  ignoreCase: boolean;
  nullHandling: "NATIVE" | "NON_NULL" | "NULLS_FIRST" | "NULLS_LAST";
  isDescending: boolean;
  isAscending: boolean;
}

export interface Pagination {
  pageNumber: number;
  pageSize: number;
  sort: PaginationSort[];
  offset: number;
  isPaged: boolean;
  isUnpaged: boolean;
  totalPages: number;
  totalItems: number;
  isLastPage: boolean;
  currentPageSize: number;
  currentPageNumber: number;
  sortOptions: PaginationSort[];
  itemsInCurrentPage: number;
  isFirstPage: boolean;
  isEmpty: boolean;
}

export interface IGetPatrimoniesWithAccountContent extends IGetPatrimonyData {
  cuentas: AccountPatrimonyData[];
}

export interface IGetPatrimoniesWithAccountData {
  content: IGetPatrimoniesWithAccountContent[];
  pageable: Pagination;
  totalPages: number;
  totalElements: number;
  last: boolean;
  size: number;
  number: number;
  sort: PaginationSort[];
  numberOfElements: number;
  first: boolean;
  empty: boolean;
}

export type IGetPatrimoniesWithAccountResponse =
  BaseResponse<IGetPatrimoniesWithAccountData>;

export interface IPatrimonData {
  library: string;
  company: string;
  startDate: string;
  endDate: string;
  code: string;
}

export interface IPatrimonWithAccount extends IPatrimonData {
  accounts: IAccountPatrimonyData[];
}

export interface ITranferAccountDataFormat {
  libreria: string;
  fdesde: string;
  fhasta: string;
  codCliente: string;
  ccuenta: string;
  cbco20: string;
  file: string;
  ccta20: string;
  ccon20: string;
  tmon20: string;
  tcta20: string;
  cargaOk: string;
  nbanco: string;
}
