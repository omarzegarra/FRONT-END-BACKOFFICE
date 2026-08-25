export interface IProxyDataJuridical {
	tipoDoc: string;
	nroDoc: string;
	nombres: string;
	apellidoPaterno: string;
	apellidoMaterno: string;
}

export interface IPowerDataJuridical {
	nroPartida: string;
	lugarInscripcion: string;
	fechaInscripcion: string;
}

export interface IRegisterJuridicalPersonalDataBody {
	codigoCliente: string;
	tipoCliente: string;
	tipoCuenta: string;
	razonSocial: string;
	nombreComercial: string;
	paisConstitucion: string;
	paisInscripcion: string;
	tipoDoc: string;
	nroDoc: string;
	nroPartidaRegistral: string;
	fechaConstitucion: string;
	emailCorporativo: string;
	codigoEmpresa: string;
	codigoUsuario: number;
	usuario: string;

	fondoMutuos: string;
	fondoInversiones: string;  
	vinculacion: string;      
	tipoVinculacion: string;  
	envioFicha: string;

	ubigeo: string;
	direccion: string;
	telefono: string;
	fideicomisario: string;
	fideicomitente: string;
	funcionario: string;

	tipoPjOtros?: string;
	politicaProteccionDatos?: boolean;
	tratamientoDatos?: boolean;

	// Declaración de Residencia Fiscal (solo SAF con país de constitución != PE)
	numTin?: string;
	indicadorTin?: string;
	descMotivoTin?: string;
}
