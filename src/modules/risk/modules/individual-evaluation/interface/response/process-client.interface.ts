export interface IProcessClientResponse {
  reporteClienteDni: null;
  reporteClienteRuc: ReporteClienteRuc;
  reporteClienteRucRepresentante: ReporteClienteRucRepresentante;
  reporteClienteRucDomicilioFiscal: ReporteClienteRucDomicilioFiscal;
  reporteClienteSentinel: ReporteClienteSentinel;
  reporteClienteCoril: ReporteClienteCoril;
  reporteClienteTopTen: ReporteClienteTopTen;
  reporteClientePuntaje: ReporteClientePuntaje;
  reportePdf: null;
}

export interface ReporteClienteCoril {
  success: boolean;
  message: string;
  data: ReporteClienteCorilData;
}

export interface ReporteClienteCorilData {
  pagosCoril: string;
  plazosPromedio: string;
}

export interface ReporteClientePuntaje {
  scoring: string;
  sbs: string;
  pagosCoril: string;
  plazosPromedio: string;
  montoTotal: string;
  puntajeCuantitativo: number;
  puntajeCualitativo: number;
  ciuuDescripcion: string;
  cuantitativoAniosMercado: number;
  cuantitativoAniosMercadoPuntaje: number;
  cuantitativoScoreSentinel: string;
  cuantitativoScoreSentinelPuntaje: number;
  cuantitativoCalificacionSbs: string;
  cuantitativoCalificacionSbsPuntaje: number;
  cuantitativoTotalProtestos: number;
  cuantitativoTotalProtestosPuntaje: number;
  cuantitativoArreglos: string;
  cuantitativoArreglosPuntaje: number;
  cuantitativoPagosCoril: string;
  cuantitativoPagosCorilPuntaje: number;
  cualitativoTamanioEmpresa: string;
  cualitativoTamanioEmpresaPuntaje: number;
  cualitativoGrupoEconomico: string;
  cualitativoGrupoEconomicoPuntaje: number;
  cualitativoSectorEconomico: string;
  cualitativoSectorEconomicoPuntaje: number;
  cualitativoSectorEconomicoScoring: string;
  cualitativoOpinionGerencia: string;
  cualitativoOpinionGerenciaPuntaje: number;
}

export interface ReporteClienteRuc {
  success: boolean;
  estado: null;
  message: string;
  data: ReporteClienteRucData;
}

export interface ReporteClienteRucData {
  direccion: string;
  direccionCompleta: string;
  ruc: string;
  razonSocial: string;
  estado: string;
  condicion: string;
  departamento: string;
  provincia: string;
  distrito: string;
  ubigeoSunat: string;
}

export interface ReporteClienteRucDomicilioFiscal {
  success: boolean;
  estado: null;
  message: string;
  data: ReporteClienteRucDomicilioFiscalData;
}

export interface ReporteClienteRucDomicilioFiscalData {
  codigo: string;
  tipoDeEstablecimiento: string;
  actividadEconomica: string;
  direccion: string;
  direccionCompleta: string;
  departamento: string;
  provincia: string;
  distrito: string;
  ubigeoSunat: string;
}

export interface ReporteClienteRucRepresentante {
  success: boolean;
  estado: null;
  message: string;
  data: ReporteClienteRucRepresentanteData;
}

export interface ReporteClienteRucRepresentanteData {
  tipoDeDocumento: string;
  numeroDeDocumento: string;
  nombre: string;
  cargo: string;
  fechaDesde: string;
}

export interface ReporteClienteSentinel {
  success: boolean;
  estado: null;
  message: string;
  data: ReporteClienteSentinelData;
}

export interface ReporteClienteSentinelData {
  Resultado: Resultado;
  Dictamen: string;
  Motivos: any[];
  scoreSabio: number;
  NivelRiesgo: string;
  recomendacion: string;
  CapacidadPago: string;
}

export interface Resultado {
  Documento: string;
  RazonSocial: string;
  FechaProceso: string;
  Semaforos: string;
  Nota: string;
  NroBancos: number;
  DeudaTotal: number;
  VencidoBanco: number;
  Calificativo: string;
  SemaActual: string;
  SemaPrevio: string;
  SemaPeorMejor: string;
  SemaPeorMejorDescripcion: null;
  Documento2: string;
  EstDomic: string;
  EstDomicDescripcion: null;
  CondDomic: string;
  CondDomicDescripcion: null;
  DeudaTributaria: number;
  DeudaLaboral: number;
  DeudaImpaga: number;
  DeudaProtestos: number;
  PlazoPromedioNoFinanciero: number;
  DeudaSbs: number;
  TarCtas: number;
  RepNeg: string;
  TipoActv: string;
  FechIniActv: string;
  DireccionFiscal: string;
  CodigoWs: string;
  CodigoWsDescripcion: string;
}

export interface ReporteClienteTopTen {
  success: boolean;
  message: string;
  data: ReporteClienteTopTenData;
}

export interface ReporteClienteTopTenData {
  ruc: string;
  ranking: string;
  facturadoMinimo: string;
  facturadoMaximo: string;
  razonSocial: string;
  ciiu: string;
  ciiuRev4: null;
  descripcionCiiu: null;
  descripcionCiiuRevision4: null;
  sectorEsp: string;
  tamano: string;
}

export interface IProcessClient {
  clientReportDni: null;
  clientReportRuc: ClientReportRuc;
  clientReportRucRepresentative: ClientReportRucRepresentative;
  clientReportRucFiscalAddress: ClientReportRucFiscalAddress;
  clientReportSentinel: ClientReportSentinel;
  clientReportCoril: ClientReportCoril;
  clientReportTopTen: ClientReportTopTen;
  clientReportScore: ClientReportScore;
  reportPdf: null;
}

export interface ClientReportCoril {
  success: boolean;
  message: string;
  data: ClientReportCorilData;
}

export interface ClientReportCorilData {
  corilPayments: string;
  averageTerms: string;
}

export interface ClientReportScore {
  scoring: string;
  sbs: string;
  corilPayments: string;
  averageTerms: string;
  totalAmount: string;
  quantitativeScore: number;
  qualitativeScore: number;
  ciiuDescription: string;
  quantitativeYearsInMarket: number;
  quantitativeYearsInMarketScore: number;
  quantitativeSentinelScore: string;
  quantitativeSentinelScoreRating: number;
  quantitativeSbsRating: string;
  quantitativeSbsRatingScore: number;
  quantitativeTotalProtests: number;
  quantitativeTotalProtestsScore: number;
  quantitativeArrangements: string;
  quantitativeArrangementsScore: number;
  quantitativeCorilPayments: string;
  quantitativeCorilPaymentsScore: number;
  qualitativeCompanySize: string;
  qualitativeCompanySizeScore: number;
  qualitativeEconomicGroup: string;
  qualitativeEconomicGroupScore: number;
  qualitativeEconomicSector: string;
  qualitativeEconomicSectorScore: number;
  qualitativeSectorScoring: string;
  qualitativeManagementOpinion: string;
  qualitativeManagementOpinionScore: number;
}

export interface ClientReportRuc {
  success: boolean;
  status: null;
  message: string;
  data: ClientReportRucData;
}

export interface ClientReportRucData {
  address: string;
  fullAddress: string;
  ruc: string;
  businessName: string;
  status: string;
  condition: string;
  department: string;
  province: string;
  district: string;
  sunatUbigeo: string;
}

export interface ClientReportRucFiscalAddress {
  success: boolean;
  status: null;
  message: string;
  data: ClientReportRucFiscalAddressData;
}

export interface ClientReportRucFiscalAddressData {
  code: string;
  establishmentType: string;
  economicActivity: string;
  address: string;
  fullAddress: string;
  department: string;
  province: string;
  district: string;
  sunatUbigeo: string;
}

export interface ClientReportRucRepresentative {
  success: boolean;
  status: null;
  message: string;
  data: ClientReportRucRepresentativeData;
}

export interface ClientReportRucRepresentativeData {
  documentType: string;
  documentNumber: string;
  name: string;
  position: string;
  sinceDate: string;
}

export interface ClientReportSentinel {
  success: boolean;
  status: null;
  message: string;
  data: ClientReportSentinelData;
}

export interface ClientReportSentinelData {
  result: Result;
  opinion: string;
  reasons: any[];
  sabioScore: number;
  riskLevel: string;
  recommendation: string;
  paymentCapacity: string;
}

export interface Result {
  document: string;
  businessName: string;
  processDate: string;
  semaphores: string;
  note: string;
  bankCount: number;
  totalDebt: number;
  overdueBankDebt: number;
  rating: string;
  currentSemaphore: string;
  previousSemaphore: string;
  worstBestSemaphore: string;
  worstBestSemaphoreDescription: null;
  document2: string;
  domicileStatus: string;
  domicileStatusDescription: null;
  domicileCondition: string;
  domicileConditionDescription: null;
  taxDebt: number;
  laborDebt: number;
  unpaidDebt: number;
  protestDebt: number;
  avgNonFinancialTerm: number;
  sbsDebt: number;
  cardAccounts: number;
  negativeReport: string;
  activityType: string;
  activityStartDate: string;
  fiscalAddress: string;
  wsCode: string;
  wsCodeDescription: string;
}

export interface ClientReportTopTen {
  success: boolean;
  message: string;
  data: ClientReportTopTenData;
}

export interface ClientReportTopTenData {
  ruc: string;
  ranking: string;
  minInvoicing: string;
  maxInvoicing: string;
  businessName: string;
  ciiu: string;
  ciiuRev4: null;
  ciiuDescription: null;
  ciiuRevision4Description: null;
  specialSector: string;
  size: string;
}
