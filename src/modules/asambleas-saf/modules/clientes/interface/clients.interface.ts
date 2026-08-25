
export interface IGetListParticipantResponse {
    codCliente: string;
    nombre: string;
}

export interface IPageRequest {
    page: number;
    size: number;
}

export interface IGetListClientesPaginadoBody {
    codFunc: string;
    fechaCierre: string;
    cpHab: string;
    codCli: string;
}

export interface IGetListOfficialsResponse {
    nombreCompleto: string;
    codFunc: string;
    codAcc: string;
    nombres: string;
    apellidos: string;
    nroDocumento: string;
    telefono: string;
    email: string;
}

export interface IGetListClientResponse {
    codCliente: string;
    nombreCliente: string;
    generacionCpHabilitada: string;
    tipoSujetoCp: string;
    tipoSujetoCpDesc: string;
    nombreSujetoCp: string;
    nroDocSujetoCp: string;
    telefonoSujetoCp: string;
    emailSujetoCp: string;
    tipoFirmaCp: string;
    tipoFirmaDescCp: string;
    cantEmails: number;
    emailFirmante: string;
}

export interface IGetListClientFormatted {
    clientCode: string;
    clientName: string;
    cpGenerationEnabled: string;
    subjectCpType: string;
    subjectCpTypeDesc: string;
    subjectCpName: string;
    subjectCpDoc: string;
    subjectCpPhone: string;
    subjectCpEmail: string;
    signatureTypeCp: string;
    signatureTypeDescCp: string;
    emailsAmount: number;
    signatoryEmail: string[];
}

export interface IRegisterClienteFirmanteBody {
    codCliente: string;
    generacionCpHabilitada: string;
    tipoSujetoCp: string;
    nombresSujetoCp: string;
    apellidosSujetoCp: string;
    nroDocSujetoCp: string;
    telefonoSujetoCp: string;
    emailSujetoCp: string;
    tipoFirmaCp: string;
    idFuncGeneral: string;
}

export interface IGetCatalogElementResponse {
    id: string;
    descripcion: string;
}

export interface IGetUserSignerInfoResponse {
    id: string,
    name: string,
    email: string,
    signUrlKeynua: string
}

export interface IGetLoteSignCPResponse {
    id: number,
    anio: number,
    user: string,
    cantCPLote: number,
    estado: string,
    msgLote: string
}

export interface IGetSignatoryDataResponse {
    funcionario: string;
    codCliente: string;
    generacionCpHabilitada: string;
    tipoSujetoCp: string;
    nombresSujetoCp: string;
    apellidosSujetoCp: string;
    nroDocSujetoCp: string;
    telefonoSujetoCp: string;
    emailSujetoCp: string;
    tipoFirmaCp: string;
    funcGenId: string;
}

export interface IGetSignatoryDataFormatted {
    officialCode: string;
    clientCode: string;
    cpGenerationEnabled: string;
    subjectCpType: string;
    subjectCpName: string;
    subjectCpLastName: string;
    subjectCpDoc: string;
    subjectCpPhone: string;
    subjectCpEmail: string;
    signatureTypeCp: string;
    funcGenId: string
}

export interface IGetParticipacionesClienteResponse {
    codFondo: string;
    nombreFondo: string;
    cantidadCuotas: number;
    valorCuota: number;
}

export interface IGetParticipacionesClienteFormatted {
    fundCode: string;
    fundName: string;
    quotasAmount: number;
    quotaValue: number;
}

export interface IGetFuncionariosGenerales {
    id: string,
    dni: string,
    fullName: string,
    lastName: string,
    phone: string,
    email: string
}

export interface IFilterColumn {
  data: IGetListClientFormatted[];
  toggleSelectAllRows ?: (cartasPoder: IGetListClientFormatted[]) => void;
  checkedValue ?: boolean;
}

export interface IRegisterClienteMasivoBody {
    tipoSujetoCp: string,
    nombresSujetoCp: string,
    apellidosSujetoCp: string,
    nroDocSujetoCp: string,
    telefonoSujetoCp: string,
    emailSujetoCp: string,
    tipoFirmaCp: string,
    idFuncGeneral?: string,
    listCodClients: string[]
}