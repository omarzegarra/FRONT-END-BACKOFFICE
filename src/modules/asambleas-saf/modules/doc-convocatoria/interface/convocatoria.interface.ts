
export interface IGestionConvocatoriaResp {
  anio: string,
    codFon: string,
    nomFon: string,
    esquela: string,
    docInform: string,
    estado: string,
    estadoDesc: string,
    fecAvisoConv: string,
    docsReq: string[];
    agendaClosed: string,
    nomAbrevFon: string,
    docsGenerated: IDocAsambleaResp[],
    nomFormalFondo: string
}

export interface IDocAsambleaResp {
    docId: string,
    docName: string
}

export interface IGestionConvFilterReq {
    anio: string,
    codFondo: string,
    fase: string,
    fecAvisoConv: string
}

export interface IFilterColumn {
  data: IGestionConvocatoriaResp[];
  toggleSelectAllRows ?: (listGestConv: IGestionConvocatoriaResp[]) => void;
  checkedValue ?: boolean;
  toggleSelectPubAllRows ?: (listGestConv: IGestionConvocatoriaResp[]) => void;
  toggleSelectSendAllRows ?: (listGestConv: IGestionConvocatoriaResp[]) => void;

}

export interface IAsambleaKeyReq {
    anioAsam: string,
    codFon: string,
    nomAbrevFon: string,
    nomFormalFondo: string,
    fecAvisoConv: string
}

export interface IDocConvocatoriaResp {
    anio: string,
    codFon: string,
    docId: string,
    docName: string,
    fCreated: string,
    estGestionConv: string
}

export interface IDocConvocatoriaReq {
    anio: string,
    codFon: string,
    nomAbrevFon: string,
    docId: string,
    docName: string,
    docIdsReq: string
}

export interface IDocConvPublicarReq {
    anio: string,
    codFon: string,
    nameDocInf: string,
    nameEsquela: string
}

export interface ISendConvocatoriaReq {
    anio: string,
    codFon: string,
    nomFormalFondo: string,
    nameEsquela: string
}

