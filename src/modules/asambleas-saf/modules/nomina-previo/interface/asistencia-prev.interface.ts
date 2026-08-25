export interface IAsistenciaPreviewResp {
  codSaf: string,
  nroCuotas: number,
  participacion: number,
  prevRegApellido: string,
  prevRegEmail: string,
  prevRegName: string,
  prevRegNroDoc: string,
  registrantId: string,
  repreName: string,
  rol: string,
  tipoCliDesc: string,
  tipoCliente: string,
  tipoCuenDesc: string,
  tipoCuenta: string,
  representacion: string[]
}

export interface IAsistenciaPreviewFilterReq {
    codFon: number,
    closedDate: string,
    nroDoc: string,
    convocatoriaId: number,
    statusRegister: string
};

export interface IAsistenciaRegistranteSaveReq {
    idConvocation: number,
    documentNumber: string,
    firstName: string,
    lastName: string,
    email: string,
    assemblyRole: string,
    codsaf: string,
    represented ?: IAsistenciaRepreSavReq[]
};

export interface IAsistenciaRepreSavReq {
    codsaf: string
}

export interface IAsistenciaRegSaveResponse {
    registrantId: number, // ID interno del registrante
    assemblyConvocationId: number, // ID de la convocatoria asociada
    zoomRegistrantId: string, // ID del registrante en Zoom
    zoomRegistrantUrl: string, // URL de unión de Zoom
    documentNumber: string,
    firstname: string,
    lastname: string,
    email: string,
    assemblyRole: string,
    codsaf: string,
    accreditedInstallation: string, // Estado de acreditación
};

export interface IConvocatoriaResponse {
    idConvocation: number,
    description: string,
    fundCloseDate: string,
    fundCode: number
}

export interface IFilterColumn {
  data: IAsistenciaPreviewResp[];
  toggleSelectAllRows?: (listAsistenciaPreview: IAsistenciaPreviewResp[]) => void;
  checkedValue?: boolean;
}