// ============================================
// Interfaces de Filtros
// ============================================

export interface IImportantFactsFilter {
  anio: string;
  mes: string;
  estado: string;
  oferta: string;
  codFondo: string;
  tipo: string;
}

export interface IImportantFactsFilterBody {
  year: string | null;
  month: string | null;
  status?: string;
  type?: string;
  codFund?: number;
}

export interface IGetImportantFactsRequest {
  year: string | null;
  month: string | null;
  status?: string;
  type?: string;
  codFund?: number;
}

// El export siempre envía los 3 filtros en el query string, vacíos si no se seleccionaron
// (ej. &status=&type=P&codFund=), en vez de omitir la clave.
export interface IExportImportantFactsExcelRequest {
  year: string;
  month: string;
  status: string;
  type: string;
  codFund: string;
}

export interface IGetFondosRequest {
  idRecord: number;
  type: string;
  page?: number;
  size?: number;
}

export interface IGetFundsListRequest {
  idRegistro: number | string;
  tipo: string;
}

export interface IGetFondosListRequest {
  page: number;
  size: number;
}

export interface IGetFundsWithoutHdiRequest {
  period: string;
  page?: number;
  size?: number;
}

export interface IAssignMessageWithoutHdiRequest {
  fondos: string[];
  period: string;
}

export const DEFAULT_VALUES_FILTER: IImportantFactsFilter = {
  anio: "",
  mes: "",
  estado: "",
  oferta: "",
  codFondo: "",
  tipo: "",
};

// ============================================
// Interfaces de Datos
// ============================================

export interface IImportantFactsRow {
  id: number;
  date: string;
  summary: string;
  firstSummary: string;
  observations: string;
  status: string;
  fundList: any[];
}

export interface IImportantFactsRowDisplay {
  id: number;
  fechaHecho: string;
  primerResumen: string;
  estado: string;
  observaciones?: string;
  fundList?: any[];
  fondos?: IFondoItem[];
}

export interface IFondoItem {
  codigo: string;
  descripcion: string;
  selected?: boolean;
  adicional?: string;
}

export interface IFondoSinHDIItem {
  codigoFondo: string;
  nombreFondo: string;
  selected: boolean;
}

export interface IOption {
  codigo: string;
  descripcion: string;
}

export interface IBaseResponse<T = any> {
  status: string;
  message: string;
  data: T;
}

export interface ICatalogResponse {
  status: string;
  message: string;
  data: ICatalogItem[];
}

export interface IImportantFactsListResponse {
  status: string;
  message: string;
  data: IImportantFactsData[];
}

export interface IImportantFactsData {
  id: number;
  date: string;
  summary: string;
  firstSummary: string;
  status: string;
  fundList: any[];
}

export interface IPublishResponse {
  status: string;
  message: string;
  data: {
    id: number;
    publicationStatus: string;
  };
}

export interface IFondosViewResponse {
  status: string;
  message: string;
  data: {
    content: IFondoItem[];
    pageable: any;
    totalElements: number;
    totalPages: number;
    number: number;
    size: number;
  };
}

export interface IFondosListResponse {
  status: string;
  message: string;
  data: {
    content: IFondoItem[];
    pageable: any;
    totalElements: number;
    totalPages: number;
    number: number;
    size: number;
  };
}

export interface IFondosSinHDIResponse {
  status: string;
  message: string;
  data: IFondoSinHDIItem[];
}
export interface ISaveImportantFactsRequest {
  idRecord?: number;
  idRegistro?: number;
  date: string;
  fecha?: string;
  summary: string;
  resumen?: string;
  observations: string;
  observaciones?: string;
  fundsListing: string;
  listadoFondos?: string;
  auditUser: string;
  usuarioAudit?: string;
  opt: string;
  publicationStatus?: string;
  status?: string;
}

export interface ISaveImportantFactsResponse {
  status: string;
  message: string;
  data: {
    id: number;
    status: string;
  };
}

export interface IDeleteImportantFactRequest {
  idRecord: number;
  auditUser: string;
}

export interface IDeleteImportantFactResponse {
  status: string;
  message: string;
  data: {
    id: number;
    publicationStatus: string;
  };
}

export interface IApproveImportantFactRequest {
  idRecord: number;
  auditUser: string;
}

export interface IApproveImportantFactResponse {
  status: string;
  message: string;
  data: {
    id: number;
    publicationStatus: string;
  };
}

export interface ICatalogItem {
  codigo: string;
  descripcion: string;
}

export interface IFondosListWithPagination {
  lista: IFondoItem[];
  totalElements?: number;
  totalPages?: number;
  number?: number;
  size?: number;
}

export interface IServiceParams {

}

export interface IServiceResponse<T = any> {
  data?: T;
  lista?: T;
  status?: string;
  message?: string;
  totalElements?: number;
  totalPages?: number;
  number?: number;
  size?: number;
}

export interface IPaginatedFundsResponse {
  content: IFondoItem[];
  pageable?: any;
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

export interface IPaginatedFundsWithoutHdiResponse {
  content: IFondoSinHDIItem[];
  pageable?: any;
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

// Tipos específicos para funciones del servicio
export interface IGetYearsResponse extends IServiceResponse<ICatalogItem[]> {}
export interface IGetMonthsResponse extends IServiceResponse<ICatalogItem[]> {}
export interface IGetStatusesResponse extends IServiceResponse<ICatalogItem[]> {}
export interface IGetOffersResponse extends IServiceResponse<ICatalogItem[]> {}
export interface IGetFundsByOfferResponse extends IServiceResponse<ICatalogItem[]> {}

export interface IGetImportantFactsResponse extends IServiceResponse<IImportantFactsData[]> {}
export interface IPublishImportantFactResponse extends IServiceResponse {}

export interface IGetFondosViewResponse extends IServiceResponse<IPaginatedFundsResponse> {}
export interface IGetFondosResponse extends IServiceResponse<IFondoItem[]> {}
export interface IGetFundsWithoutHdiResponse extends IServiceResponse<IPaginatedFundsWithoutHdiResponse | IFondoSinHDIItem[]> {}
export interface IAssignMessageWithoutHdiResponse extends IServiceResponse {}

export interface ISaveImportantFactsResponse extends IServiceResponse<{ id: number; status: string }> {}
export interface IDeleteImportantFactResponse extends IServiceResponse<{ id: number; publicationStatus: string }> {}
export interface IApproveImportantFactResponse extends IServiceResponse<{ id: number; publicationStatus: string }> {}
