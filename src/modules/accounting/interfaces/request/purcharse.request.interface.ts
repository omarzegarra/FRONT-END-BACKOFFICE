export interface ExportPurchaseRequest {
	periodicidad: string;
	codemp: string[];
	anio: string;
	mes: string;
	filename?: string;
}

export type ExportReportSirePurchase = Omit<ExportPurchaseRequest, "periodicidad">;

export interface GenerateDetraccionesPurchaseRequest extends ExportReportSirePurchase {
	codusu: string;
}

export interface FacturaSire {
	ruc: string;
	nombreEmpresa: string;
	periodo: string;
	sunat: string;
	fechaEmision: string;
	fechaVencimiento: string;
	tipoComprobante: string;
	serie: string;
	damSci: string;
	nroComprobante: string;
	nroFinal: string;
	tipoDocProveedor: string;
	rucProveedor: string;
	razonSocial: string;
	baseImponible: string;
	igv: string;
	baseImponible1: string;
	igvg: string;
	baseImponible2: string;
	igvgsc: string;
	valor: string;
	isc: string;
	icbper: string;
	otros: string;
	total: string;
	moneda: string;
	tipoCambio: string;
	fechaMod: string;
	tipoDocMod: string;
	serieMod: string;
	dam: string;
	nroComprobanteMod: string;
	clasificacion: string;
	contrato: string;
	porcentaje: string;
	impuesto: string;
	car: string;
	libre: string;
	estCp: string;
	estRuc: string;
	codContrib: string;
	codemp: string;
	enAs400: boolean;
	importeDiferencia: string;
}

export interface PeriodoDescargaItem {
	codemp: string;
	periodo: string;
}

export interface PeriodoDescargaResponse {
	code: string;
	message: string;
	data: PeriodoDescargaItem[];
}

export enum TipoDocumentoSire {
	XML = 'XML',
	CDR = 'CDR',
	PDF = 'PDF',
}

export interface EmpresaDocumentoSire {
	rucEmpresa: string;
	codemp: string;
	cantidadFacturas: number;
	facturas: { serie: string; numero: string; rucProveedor: string; tipoComprobante: string }[];
}

export interface DescargarDocumentosSireRequest {
	tipoDocumento: TipoDocumentoSire;
	periodo: string;
	codusu: string;
	empresas: EmpresaDocumentoSire[];
}
