export interface ApplyCreditBalanceRequest {
        idVuelto: number;
        usuario: string;
        documentos: {
                referenciaDocumento: number;
                montoAplicado: number;
        }[];
}