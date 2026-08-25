
export interface IGetInvestmentFundResponse {
    codFon: string,
    descripcion: string
}

export interface IGetInvFundConfigResponse {
    id: string,
    codFon: string,
    moneda: string,
    descMoneda: string,
    teaIni: string,
    teaOpe: string,
    plazo: string,
    utilidad: string,
    descUtilidad: string,
    fechaIniPreoperativa: string,
    fechaFinPreoperativa: string,
    nombreFondo: string,
    cuotasMinimas: string,
    fechaIniOperativa: string,
    fechaFinOperativa: string,
    habilitaEnSimulador: string,
    habilitaEnSuscripcion: string
}

export interface IGetInvFundConfigByDate {
    bloque: string,
    cuotasDisponibles: string,
    codigoFondo: string,
    tipoOperacion: string
}

export interface IGetSimulatorResponse {
    estado: boolean,
    mensaje: string,
    pdgenerado: string,
    pdfname: string,
    nombreFondo: string,
    nombreCliente: string
    listRetail: Array<IGetTotalScheduleResponse>
}

export interface IGetTotalScheduleResponse {
    listSimuladorDTO: Array<IGetDetailScheduleResponse>,
    totalRedencion: string
    totalUtildad: string
    totalReTencion: string
    totalNetoPagar: string
    valorCuota: string
    numeroCuotas: string
    importeDepositar: string
    moneda: string
    rendimientoEstimado: string
    fechaEntrada: string
    plazo: string
    pagoUtilidades: string
    mensaje: string
    descTipoPersona: string
    porcRetencion: string
    comsionesIntermediacion: string
    montoDepositado: string
    tipoColocador: 'P' | 'T'
}

export interface IGetDetailScheduleResponse {
    fechaCorte: string,
    fechaPago: string
    inversion: string
    redencion: string
    utilidadGenerada: string
    retencion: string
    netoPagar: string
}

export interface ISimulatorFilterRequest {
    codFon: string
    dia: string
    montoInversion: string
    tipoPersona: string
    codUsuario: string
    tipoEvento: string
    validacionMonto: number
}