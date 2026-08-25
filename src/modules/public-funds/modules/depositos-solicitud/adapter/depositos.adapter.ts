import { IInsertDepositBody } from "../interfaces/depositos-solicitud.interface";
import { AddDepositFormSchema } from "../schema/add-deposit.schema";

export const formatDepositAdapter = (data: AddDepositFormSchema): IInsertDepositBody => {
    return {
        codigoDeposito: "0",
        codigoSolicitud: "",
        codigoBanco: data.bankCode,
        nroOperacion: data.operationNumber,
        codigoForma: data.depositType,
        importe: data.amount.replaceAll(",", ""),
        nombreUsuario: "",
        extension: ""
    };
};