export interface IRegistrantesAsamResp {
  registrantId: number,
  firstName: string,
  lastName: string,
  role: string,
  email: string,
  shares: number,
  documentNumber: string,
  participation: number,
  zoomUrl: string,
  fecEnvio: string
}

export interface IAsambleaRegFiltersReq {
  idConvocation: number,
  fCierre: string,
  codFon: number,
  idRegistrant: string
}

export interface IRegistrantEmailAsambleaReq {
  nombres: string,
  apellidos: string,
  email: string,
  urlWebinar: string,
  registrantId: number
}

export interface IRegistrantEmailAsambleaFullReq {
  convocationId: number,
  registrantsReq: IRegistrantEmailAsambleaReq[]
}

export interface IRegistrantEmailAsambleaFullReq {
  convocationId: number,
  registrantsReq: IRegistrantEmailAsambleaReq[]
}

export interface IGetAsistenteListAOptionResp {
  idRegistrant: string,
  description: string
}

export interface IFilterColumn {
  data: IRegistrantesAsamResp[];
  toggleSelectAllRows?: (listRegistrantesAsam: IRegistrantesAsamResp[]) => void;
  checkedValue?: boolean;
  toggleSelectEnvioAllRows?: (listRegistrantesAsam: IRegistrantesAsamResp[]) => void;
}