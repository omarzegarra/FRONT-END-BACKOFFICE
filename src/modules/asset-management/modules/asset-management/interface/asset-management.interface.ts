export interface IPatrimonyItem {
	id: string;
	patrimonyCode: string;
	patrimonySubCode: string;
	productCode: string;
	productName: string;
	entryDate: string;
	productLocation: string | null;
	ownerCode: string | null;
	ownerParticipationPercentage: number | null;
	productAccountingAccount: string;
	currencyIso: string;
	valuationAmount: number;
  netValue: number;
	productTransactionCode: string;
	status: string;
	address: string;
	detalle: string;
	descripcion: string;
	ubigeo: string;
	placa: string;
	partidaRegistralBase64: boolean;
	tasacionBase64: boolean;
	certificadoContableBase64: boolean;
	copiaLiteralBase64: boolean;
  insurancePolicyBase64: boolean;
	owners: number;

  estadoTasacion: string;
  fechaVencimientoTasacion: string;
  estadoPolizaSeguro: string;
  fechaVencimientoPolizaSeguro: string;
}

export interface IPatrimonyItemResum {
  codemp: number;
  nomemp: string;
  libreria: string;
  cantidadActivos: number;
  sinDocumentos: number;
  sinCotizacion: number;
  sinPartidaRegistral: number;
  sinCertificadoContable: number;
  sinCopiaLiteral: number;
  sinPolizaSeguro: number;
}

export interface OwnerShipDTO {
	ownerCode: string;
	ownerName: string;
	ownershipPercentage: number;
}

interface IPagination {
	page: number;
	size: number;
	totalPages: number;
	totalItems: number;
}

export interface IPatrimonyResponse {
	items: IPatrimonyItem[];
	pagination: IPagination;
}

export interface IPatrimonyResumeResponse {
  items: IPatrimonyItemResum[];
  pagination: IPagination;
}

export interface AssetRegistrationImportResultDTO {
  successCount: number;
  errorCount: number;
  error: string[];
}

export interface AssetImportBatchDTO {
  id: number;
  companyCode: string;
  fileName: string;
  status: string;
  totalRows: number;
  successCount: number;
  errorCount: number;
  createdAt: string;
  updatedAt: string;
  error: string[];
}

export interface AssetImportDetailDTO {
  id: number;
  rowNumber: number;
  status: string;
  errorMessage?: string;
  createdAt: string;
}

export interface IPatrimonyRegisterResponse {
	id: number;
	patrimonyCode: string;
	patrimonySubCode: string;
}

export interface ChangeStatusAssetManagementRequest {
	subCodes: string[];
	newStatus: string;
	companyId: number,
}

export interface RegisterPatrimonyBody {
	countryCode: string;
	entryDate: string;
	patrimonyCode: string;
	patrimonySubCode: string;
	productCode: string;
	currencyIso: string;
	valuationAmount: number;
	valuationDate: string;
	productTransactionCode: string;
	userCode: number;
	address: string;
	companyCode: number;
	detalle?: string;
	descripcion?: string;
	ubigeo?: string;
	placa?: string;
  depreciationValue?: number;
  revaluationValue?: number;
  exchangeRate?: number;

	owners: {
		ownerCode: string;
		ownershipPercentage: number;
	}[];

	registryRecordFile: File | null;
	appraisalFile?: File | null;
	accountingCertFile?: File | null;
	literalCopyFile?: File | null;
}

export interface OwnerData {
  id: number;
	code: string;
	typeDocument: string;
	numberDocument: string;
	fullName: string;
	accountingAccount: string;
	participationPercentage: number;
	isLegalEntity: boolean;
}

export interface RegisterActivoBody {
	codigoFideicomiso?: string | number;
	idTipoActivo?: string | number;
	detalle?: string;
	descripcion?: string;
	direccion?: string;
	fechaIngresoBien?: string;
	clientePropietarioId?: string | number;
	porcentajePropiedad?: number;
	codigoPais?: string;
	idMoneda?: string | number;
	valorComercial?: number;
	valorDepreciado?: number;
	valorRevaluado?: number;
	tasacion?: string;
	filesTasador?: File[];
	partidaRegistral?: File;
	certificadoContable?: File;
	copiaLiteral?: File;
	propietarios?: string;
	ubigeo?: string;
	placaVehiculo?: string;
}

export const buildRegisterActivoFormData = (body: RegisterActivoBody): FormData => {
	const formData = new FormData();

	formData.append("codigoFideicomiso", String(body.codigoFideicomiso));
	formData.append("idTipoActivo", String(body.idTipoActivo));
	formData.append("detalle", body.detalle);
	formData.append("descripcion", body.descripcion);
	formData.append("direccion", body.direccion);
	formData.append("fechaIngresoBien", body.fechaIngresoBien);
	formData.append("clientePropietarioId", String(body.clientePropietarioId));
	formData.append("porcentajePropiedad", String(body.porcentajePropiedad));
	formData.append("codigoPais", body.codigoPais);
	formData.append("idMoneda", String(body.idMoneda));
	formData.append("valorComercial", String(body.valorComercial));
	formData.append("valorDepreciado", String(body.valorDepreciado));
	formData.append("valorRevaluado", String(body.valorRevaluado));
	formData.append("tasacion", body.tasacion);
	formData.append("propietarios", body.propietarios);
	formData.append("ubigeo", body.ubigeo);
	formData.append("placaVehiculo", body.placaVehiculo);

	if (body.filesTasador) {
		body.filesTasador.forEach((file) =>
			formData.append("filesTasador", file)
		);
	}
	if (body.partidaRegistral) formData.append("partidaRegistral", body.partidaRegistral);
	if (body.certificadoContable) formData.append("certificadoContable", body.certificadoContable);
	if (body.copiaLiteral) formData.append("copiaLiteral", body.copiaLiteral);

	return formData;
};

export interface CreateAppraisalBody {
  assetRegistrationId: number;
  appraiserName: string;
  appraisalDate: string;
  expirationDate: string;
  marketValue: number;
  auctionValue: number;
  currency: string;
  exchangeRate: number;
  appraisalType: string;
  registryCode: string;
  notaryName: string;
  companyCode: number;
  typeRegister?: string;
}

export interface CreateSeguroBody {
  assetRegistrarionId: number;
  securityCompany: string;
  numberPoliza: string;
  startDate: Date;
  endDate: Date;
  companyCode: number;
}

export enum AssetDocumentType {
  PartidaRegistral = "partida-registral",
  Tasacion = "tasacion",
  CertificadoContable = "certificado-contable",
  CopiaLiteral = "copia-literal",
  InsurancePolicy = "insurance-policy",
}

export interface IClientItem {
	assetOwnershipId: number | null;
	assetRegistrationId: number | null;
	ownershipPercentage: number | null;
	clientId: number | null;
	tipDocumento: string;
	numDocumento: string | null;
	clientNombre: string | null;
}

export interface FileResponse {
  fileName: string;
  contentType: string;
  base64: string;
}

export interface AssetRegistrationDetailsDTO {
  assetRegistration: AssetRegistrationShowUpdateDTO;
  patrimonialAsset: PatrimonialAssetShowUpdateDTO;
  currency: CurrencyShowUpdateDTO;
  transaction: AccountingTransactionShowUpdateDTO;
  ownership: OwnerShipShowUpdateDTO[];
  appraisals: AppraisalShowUpdateDTO[];
  insurancePolicies: InsurancePolicyShowUpdateDTO[];
}

export interface AssetRegistrationShowUpdateDTO {
  id: number;
  registrationCode: string;
  registrationSubCode: string;
  observations: string | null;
  entryDate: string; // formato ISO (yyyy-MM-dd)
  countryCode: string;
  valuationAmount: number;
  valuationDate: string;
  netValue: number;
  depreciationPercentage: number;
  depreciatedValue: number;
  deactivationDate: string | null;
  codusu: string | null;
  codemp: string | null;
  address: string;
  detalle: string;
  descripcion: string;
  ubigeo: string | null;
  placa: string;
  partidaRegistral: boolean;
  tasacion: boolean;
  certificadoContable: boolean;
  copiaLiteral: boolean;
  insurancePolicy: boolean;
}

export interface PatrimonialAssetShowUpdateDTO {
  id: number;
  code: string;
  name: string;
  description: string | null;
  accountingAccount: string;
  transactionCode: string;
  isService: boolean;
  productLocation: string | null;
  depreciation: number;
}

export interface CurrencyShowUpdateDTO {
  id: number;
  iso: string;
  currencyDescription: string;
}

export interface AccountingTransactionShowUpdateDTO {
  id: number;
  transactionCode: string;
  productCode: string;
  accountingAccount: string | null;
  entryDate: string;
  comment: string | null;
  status: string;
  referenceCode: string | null;
  registeredBy: string | null;
}

export interface OwnerShipShowUpdateDTO {
  id: number;
  clientId: number;
  ownershipPercentage: number;  
  client: ClientShowUpdateDTO;
}

export interface ClientShowUpdateDTO {
  id: number;
  code: string;
  fullName: string;
  documentType: string;
  entityType: string;
  phone: string;
  address: string;
}

export interface AppraisalShowUpdateDTO {
  id: number;
  appraiserName: string;
  appraisalDate: string;
  expirationDate: string;
  marketValue: number;
  auctionValue: number;
  currency: string;
  exchangeRate: number;
  appraisalType: string;
  registryCode: string;
  notaryName: string;
  files: AppraisalFileShowUpdateDTO[];
}

export interface AppraisalFileShowUpdateDTO {
  id: number;
  filePath: string;
  fileName: string;
  fileType: string;
  fileSize?: number;
}

export interface InsurancePolicyShowUpdateDTO {
  id: number;
  policyNumber: number | string;
  insuranceDate: string;
  expirationDate: string;
  insuranceCompany: string;
  files: InsurancePolicyFileShowUpdateDTO[];
}

export interface InsurancePolicyFileShowUpdateDTO {
  id: number;
  fileName: string;
  fileType: string;
  fileSize?: number;
}