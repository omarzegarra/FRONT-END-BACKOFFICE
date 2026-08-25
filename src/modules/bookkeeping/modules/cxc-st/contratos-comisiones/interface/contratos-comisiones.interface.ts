export interface GetContratosComisionesParams {
    page: number;
    size: number;
    nombre?: string;
    patrimonio?: string;
    estado?: string;
}

export interface IContratosComisionesReponse {
    items: IContratosComisionesItem[];
    paginacion: {
        page: number;
        size: number;
        totalPages: number;
        totalItems: number;
    }
}

export interface IContratosComisionesItem {
    idPropuesta: number;
    numPropuesta: string;
    fechaPropuesta: string;
    destinatario: string;
    cliente: string;
    regimenOferta: string;
    originador: string;
    fideicomisario: string;
    montoPrograma: string;
    monto1raEmision: string;
    tasa: string;
    plazo: string;
    claseValor: string;
    destinoRecursos: string;
    rucCliente: string;
    domicilioCliente: string;
    correoFacturacion: string;
    telefonoCliente: string;
    incluyeCrv: string;
    incluyeConvColocacion: string;
    estado: string;
    estadoDescripcion: string;
    usuarioCreacion: string;
    fechaCreacion: string;
    fechaModificacion: string;
    bienes: BienesItem[],
    representantes: RepresentatesItem[],
    comisiones : ComisionesItem
}

export interface IClientesItem {
    codCliente: string;
    ruc: string;
    nombre: string;
}

export interface BienesItem {
    idBien: number;
    orden: number;
    descripcion: string;
}

export interface RepresentatesItem {
    idRepresentante: number;
    tipoDocumento: string;
    orden: number;
    nombre: string;
    dni: string;
    partidaElectronica: string;
    email: string;
}

export interface ComisionesItem {
    comEstructuracion: string;
    comAdministracionMensual: string;
    comModificacionIntegral: string;
    comRepresentacion: string;
    gastoAuditoriaAnual: string;
    gastoNotariales: string;
}

export interface IRepresentanteRequest {
    idRepresentante: number;
    tipoDocumento: string;
    orden: number;
    nombre: string;
    cargo: string;
    dni: string;
    partidaElectronica: string;
    email: string;
}

export interface IComisionesRequest {
    comEstructuracion: string;
    comAdministracionMensual: string;
    comCtaBancAdicional: string;
    comModificacionIntegral: string;
    comAdendaOrdinaria: string;
    comAdendaExtraordinaria: string;
    comContratoComplement: string;
    comEmisionAdicional: string;
    comRepresentacion: string;
    comTerminacion: string;
    comEjecucion: string;
    gastoAuditoriaAnual: string;
    gastoBancApertura: string;
    gastoBancMensual: string;
    gastoCustodiaCorilSab: string;
    gastoNotariales: string;
    gastoRegistrales: string;
}

export interface IConvRefValoresRequest {
    numCmrReferenciado: string;
    rucCliente: string;
    partidaElectronica: string;
    porcentajeComExito: number;
}

export interface IConvColocCirplRequest {
    domicilio: string;
    partidaElectronica: string;
    porcentajeTasaCascada: number;
    plazoAcreditacionDias: number;
}

export interface ICrearPropuestaRequest {
    fechaPropuesta: string;
    destinatario: string;
    cliente: string;
    regimenOferta: string;
    originador: string;
    fideicomisario: string;
    montoPrograma: string;
    monto1raEmision: string;
    tasa: string;
    plazo: string;
    claseValor: string;
    destinoRecursos: string;
    rucCliente: string;
    domicilioCliente: string;
    correoFacturacion: string;
    telefonoCliente: string;
    incluyeCrv: string;
    incluyeConvColocacion: string;
    usuarioCreacion: string;
    bienes: BienesItem[];
    representantes: IRepresentanteRequest[];
    comisiones: IComisionesRequest;
    convRefValores: IConvRefValoresRequest;
    convColocCirpl: IConvColocCirplRequest;
}

export interface IEnviarFirmaRequest {
    tipos: string[];
}