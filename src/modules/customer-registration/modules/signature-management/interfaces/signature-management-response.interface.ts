export interface Signatory {
	idFirmante: string;
	codCliente: string | null;
	codClienteCorp: string | null;
	nombresCompleto: string | null;
	emailFirmante: string;
	tipoDocFirmante: string;
	estadoFirmante: string;
	codigoUsuReg: string;
	nombreFirmante: string;
	numDocFirmante: string;
}

export interface Contract {
	idContrato: string;
	codigoContrato: string;
	codigoEmpresa: string;
	titulo: string;
	estadoContrato: string;
	firmantes: Signatory[];
}

export interface Pageable {
	pageNumber: number;
	pageSize: number;
	sort: any[]; 
	offset: number;
	paged: boolean;
	unpaged: boolean;
}

export interface ContractResponse {
	content: Contract[];
	pageable: Pageable;
	totalPages: number;
	totalElements: number;
	last: boolean;
	size: number;
	number: number;
	sort: any[];
	numberOfElements: number;
	first: boolean;
	empty: boolean;
}

export interface SignatoryFormat {
	idSigner: string;
	clientCode: string | null;
	corporateClientCode: string | null;
	fullName: string | null;
	signerEmail: string;
	signerDocType: string;
	signerStatus: string;
	registeredBy: string;
	signerName: string;
	signerDocNumber: string;
}

export interface ContractFormat {
	idContract: string;
	contractCode: string;
	companyCode: string;
	title: string;
	contractStatus: string;
	signers: SignatoryFormat[];
}

export interface PageableFormat {
	pageNumber: number;
	pageSize: number;
	sort: any[];
	offset: number;
	paged: boolean;
	unpaged: boolean;
}

export interface ContractResponseFormat {
	content: ContractFormat[];
	pageable: PageableFormat;
	totalPages: number;
	totalElements: number;
	last: boolean;
	size: number;
	number: number;
	sort: any[];
	numberOfElements: number;
	first: boolean;
	empty: boolean;
}
