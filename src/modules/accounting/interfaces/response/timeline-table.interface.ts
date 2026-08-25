export interface ITimelineTableResponse {
  content: ContentData[];
  pageable: Pageable;
  last: boolean;
  totalPages: number;
  totalElements: number;
  size: number;
  number: number;
  sort: any[];
  first: boolean;
  numberOfElements: number;
  empty: boolean;
}

export interface ContentData {
  fechaValoracion?: string;
  codigoIsin?: string;
  tirAnual?: string;
  tirDiaria?: string;
  importe?: string;
  duracion?: string;
  fechaTir?: string;
  hora?: string;
  nemoni?: string;
  isin?: string;
  emisor?: string;
  moneda?: string;
  tipota?: string;
  tasacup?: string;
  fechven?: string;
  clasrsg?: string;
  valnomi?: string;
  preclmp?: string;
  sobrtas?: string;
  preclm2?: string;
  precsuc?: string;
  intcorr?: string;
  detmon?: string;
}

export interface Pageable {
  pageNumber: number;
  pageSize: number;
  sort: any[];
  offset: number;
  paged: boolean;
  unpaged: boolean;
}

export interface ITimeline {
  date: string;
  hour: string;
  mnemonic: string;
  isinCode: string;
  issuer: string;
  currency: string;
  rateType: string;
  couponRate: string;
  maturityDate: string;
  riskRating: string;
  nominalValue: string;
  cleanPricePercent: string;
  tirDaily: string;
  tirAnnual: string;
  surcharge: string;
  cleanPrice: string;
  dirtyPrice: string;
  accruedInterest: string;
  duration: string;
  ammount: string;
  currencyDetail: string;
}
