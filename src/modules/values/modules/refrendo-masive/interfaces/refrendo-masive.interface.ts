export interface IFilterListResponse {
	codigo: string;
	descripcion: string;
}

export interface IBodyGetClientsRefrendo {
	codCliente: string;
	nombreCliente: string;
	codUsu: string;
}

export interface IGetClientsRefrendoResponse {
	codCliente: string;
	nombres: string;
	tipoCuenta: string;
	rut: string,
	flagRep: string | null;
}

export interface IBodyGetOrdersRefrendo {
	codigoCliente: string,
	codigoEmpresa: string,
	anioD: string,
	mesD: string,
	diaD: string,
	anioH: string,
	mesH: string,
	diaH: string,
	idTipo: string,
	firma: string,
	codUserLog: string;
	params: Record<string, number>;
}

export interface IOrderRefrendo {
	idTipo: string;
	fecEmi: string; 
	nroOrden: string;
	tipoOrden: string;
	titulo: string;
	tituloCant: string;
	sitCert: string;
	funcionario: string;
	tipoFirma: string;
	usuario: string;
	estado: string;
	nomCli: string;
	codCli: string;
	estadoTrade: string;
	estDoc: string;
	monedaOrd: string;
	nroPol: string;
	totalRegistros: string;
	tieneRefrendo: boolean;
	uriRefrendo: string;
	mvalorMax: string; 
	nomCliRep: string;
	tieneCliRep: boolean;
	flagApoderado: string;
}

export interface IOrderRefrendoFormat {
	orderTypeId: string;
	issueDate: string; 
	orderNumber: string;
	orderType: string;
	security: string;
	securityQuantity: string;
	certificateStatus: string;
	officer: string;
	signatureType: string;
	user: string;
	status: string;
	clientName: string;
	clientCode: string;
	tradeStatus: string;
	documentStatus: string;
	orderCurrency: string;
	policyNumber: string;
	totalRecords: string;
	hasEndorsement: boolean;
	endorsementUri: string;
	maxValue: string;
	clientNameRep: string,
	hasClientRep: boolean,
	proxyFlag: string;
}

export interface IGetClientListMancomunado {
	tieneRefrendo: boolean;
	nomCliRep: string
	codCliRep: string
}