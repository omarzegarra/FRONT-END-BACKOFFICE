export interface IGenCartaPoderResp {
  anioAsamblea: number,
  codParticipe: string,
  nomParticipe: string,
  codFondo: string,
  nomFondo: string,
  cantCuotas: number,
  porcParticip: number,
  nameFile: string,
  estado: string,
  estadoDesc: string,
  enableCP: string,
  nombreCP: string,
  apellidoCP: string,
  nroDocCP: string,
  telCP: string,
  emailCP: string,
  tipoFirma: string,
  contractId: string,
  enableCalQuorum: string
}

export interface IGenCPoderFiltersReq {
  anio: number,
  codFuncionario: number,
  fechaCierre: string,
  codParticipe: number,
  codFondo: number,
  estado: string
}

export interface IFilterColumn {
  data: IGenCartaPoderResp[];
  toggleSelectAllRows ?: (cartasPoder: IGenCartaPoderResp[]) => void;
  checkedValue ?: boolean;
  toggleSelectFirmaAllRows ?: (cartasPoder: IGenCartaPoderResp[]) => void;
}

export interface IGenerateCPResp {
  pathSaved: string,
  nameFile: string,
  savedCartaP: ICartaPoderDto
}

export interface ICartaPoderDto {
  anioAsam: number,
    codPart: number,
    codFon: number,
    estadoCp: string,
    fileName: string,
    genDate: string,
    signDate: string
}

export interface ICartaPoderKeyDto {
  anioAsamblea: string,
  codFondo: string,
  codParticipe: string
}