export interface IEmpresaResponse {
    id: string;
    label: string;
}

export interface IOperacionesFideicomisoResponse {
    nroInstruccion: string;
    instruccionId: number;
    monedaId: number;
    monedaNombre: string;
    fideicomisoId: number;
    fideicomisoNombre: string;
    estadoId: number;
    estadoNombre: string;
    apellidoPaterno: string;
    apellidoMaterno: string;
    nombres: string;
    montoAprobado: number;
    montoAprobadoFormateado: string;
    fechaEmision: string;
    totalPages: number | null;
    estadoTesoreria: number;
    documentoErrorId: number | null;
    cuentaCargo: string;
    bancoCargo: string;
    documentId: number;
    validadorId: number;
    documentoList: IDocumentoList[];
}

export interface IDetalleOperacionesFideicomisoResponse {
    id: number;
    fideicomiso: string;
    clienteNombre: string;
    solicitadoMonto: string;
    solicitadoMontoSinFormato: number;
    solicitadoMoneda: string;
    moneda: string;
    bancoCargo: string;
    numeroCuenta: string;
    fechaInstruccion: string;
    estado: string;
    estadoId: number;
    montoAprobado: number;
    beneficiarioList: [],
    servicioList: [],
    documentoList: IDocumentoList[],
    validadorList: IValidadorList[],
    validadorPaso: number;
    accesoAprobar: boolean;
    flagPasoAnteriorEditable: boolean;
    voucherId: number;
    voucherNombre: string;
}

export interface IDocumentoList {
    id: number;
    nombreOriginal: string;
    flagCartaInstruccion: boolean;
    documentoPropio: boolean;
}

export interface IValidadorList {
    id: number;
    usuario: string;
    estadoId: number;
    estadoNombre: string;
    fechaValidacion: string;
    documentoId: number;
    documentoNombreOriginal: string;
    documentoPropio: boolean;
    motivoRechazo: string;
}

export interface IProveedoresResponse {
    id: string;
    label: string;
    selected: boolean;
    adicional: string;
}

export interface IClientesResponse {
    id: number;
    ruc: string;
    razonSocial: string;
    estado: number;
    fecCrea: string;
    fecModi: string;
    usuCrea: string;
    usuModi: string;
    libreria: string;
}

export interface IBasicasResponse {
    fideicomisoId: number;
    instruccionId: number;
    estTesoreria: number;
}

export interface OperacionesFideicomisoDetalle {
    nroTransaccion: number;
    estado: string;
    fechaEmision: string;
    fideicomiso: string;
    banco: string;
    numeroCuenta: string;
    moneda: string;
    monto: number;
    observacion?: string;
}

export interface IPreClienteResponse {

    flagCliente: number;
    dir: string;
    estado: string;
    nombre: string;
    codPais: string;
    ruc: string;
    tipDoc: string;
    numDoc: string;
    telCel: string;
    usrMod: string;
    codPer: number;
    usrReg: string;
    codEstado: string;
    correos: string;
    apePat: string;
    razon: string;
    apeMat: string;
    flagUserWeb: number;
    codlib: string;
    codROl: string;
    codPaisNac: string;
    digDpto: string;
    codDpto: string;
    codProv: string;
    ubigeo: string;
    secToken: string;
    secFechaExp: string;
    tipPer: string;
    tipCta: string;
    telFijo: string;
    objTipDoc: ITipoDocumento;
    objPais: IPais;
    objProv: IProvincia;
    fchReg: string;
    fchMod: string;
    codDoc: string;
    objDpto: IDepartamento;
    objDist: IDistrito;
    objPaisNac: IPaisNacimiento;
    secEstado: number

}

export interface ITipoDocumento {
    id: ITipoDocumentoId;
    descor: string;
    deslar: string;
}

export interface ITipoDocumentoId {
    digide: string;
    codtab: string;
}

export interface IPais {
    codPais: string;
    nomPais: string;
    codMoneda: string;
}

export interface IProvincia {
    codtab: string;
    nombre: string;
    capital: string;
    region: string;
}

export interface IDepartamento {
    id: ITipoDocumentoId;
    descor: string;
    deslar: string;
}

export interface IDistrito {
    codtab: string;
    nombre: string;
    capital: string;
    region: string;
}

export interface IPaisNacimiento {
    codPais: string;
    nomPais: string;
    codMoneda: string;
}

export interface BackendPreClienteResponse {
  statusCodeValue: number;
  statusCode: string;
  body: {
    lista: {
      content: IPreClienteResponse[];
      totalPages: number;
      totalElements: number;
      number: number;
      size: number;
    };
  };
}