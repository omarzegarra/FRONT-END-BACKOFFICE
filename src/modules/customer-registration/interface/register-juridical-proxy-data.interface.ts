export interface IRegisterJuridicalProxyDataBody {
	codigoCliente: string;
	codigoEmpresa: string;
	tipoDoc: string;
	nroDoc: string;
	nombres: string;
	apePat: string;
	apeMat: string;
	genero: string;
	nacionalidad: string;
	otraNacionalidad: string;
	nacionalidad2?: string;
	tipoDoc2?: string;
	nroDoc2?: string;
	paisResidencia: string;
	paisNac: string;
	fechaNac: string;
	estadoCivil: string;
	direccionDomic: string;
	ubigeo: string;
	telefono: string;
	email: string;
	profesion: string;
	tipoFirmaPoder: string;
	fechaInscripcionPoder: string;
	nroPartidaRegistralPoder: string;
	paisInscripcionPoder: string;
	esPep: string;
	codSecuencial: string;
	ocupacion: string;
	cargo: string;
	parientes: Pariente[];
	cargoPep: string;
	institucion: string;
	usuario: string;
}

export interface Pariente {
	relationCode: string;
	relatedClientId: number;
	managementType: string;
	personType: string;
	vinculo: string;
	tipoDocumento: string;
	numeroDocumento: string;
	apellidoPaterno?: string;
	apellidoMaterno?: string;
	nombres?: string;
	companyName?: string;
	participacion?: string;
}