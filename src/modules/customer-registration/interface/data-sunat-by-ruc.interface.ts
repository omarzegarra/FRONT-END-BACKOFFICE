export interface IGetDataSunatByRucResponse {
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
	nombreComercial?: string;
	fechaInicioActividades?: string;
	actividadesEconomicas?: string[];
}

export interface IGetDataSunatByRucResponseFormat {
	address: string;
	fullAddress: string;
	ruc: string;
	socialReason: string;
	status: string;
	condition: string;
	department: string;
	province: string;
	district: string;
	sunatUbigeo: string;
	street: string;
	country: string;
	commercialName: string;
	startActivityDate: string;
	economicActivity: string;
	developmentCountry: string;
}