import { BaseResponse } from "@global/global.interface";

export type IListarTransResponse = BaseResponse<DataCustody>;

export interface DataCustody {
    readonly resultados: ITransferencia[];
    readonly paginaActual: number;
    readonly tamano: number;
    readonly totalElementos: number;
    readonly totalPaginas: number;
}


export interface ITransferencia {
    readonly tipoDoc: number;
    readonly estDesc: null | string;
    readonly estTran: string;
    readonly codCli: number;
    readonly nroDoc: string;
    readonly montoTran: string;
    readonly monedaDesc: null | string;
    readonly estColorText: null | string;
    readonly estColorIcon: null | string;
    readonly idTransaccion: number;
    readonly bancoNombre: string;
    readonly nombreCli: string;
    readonly bancoLogoUrl: null | string;
    readonly estColorBox: null | string;
    readonly tipoTran: number;
    readonly cuentaTran: string;
    readonly idMoneda: number;
    readonly fechaReg: string;
    readonly tipoDocDesc: string;
    readonly tipoTranDesc: string;
    readonly nroOperacion: string;
}