export interface CreditBalance {
        idVuelto: number;
        codigoCliente: number;
        nombreCliente: string;
        ruc: number;
        codigoMoneda: number;
        moneda: string;
        codigoBanco: number;
        nombreBanco?: string;
        numeroOperacion: string;
        cuenta: string;
        tipoCambio: number;
        importeOriginal: number;
        importeAplicado: number;
        saldoDisponible: number;
        fechaRegistro: string;
        usuarioRegistro: string;
        estado: number;
}