export interface IRegisterFichaJuridicalMulticompany {
    codigoCliente: string,
    codigosEmpresas: string[]
    tipoEnvioFirma: string,
    requiereRUT: boolean,
    tieneExcepcion: boolean,
    motivoExcepcion: string,
    descMotivoExcepcion: string
    tiposDocumentoPj?: string[]
}