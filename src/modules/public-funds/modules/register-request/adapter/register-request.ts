import { extend } from "dayjs";
import { IGetFundConfigResponse, IRegisterRequestFormBody } from "../interfaces/register-request.interface";
import { RegisterRequestFormSchema } from "../schema/register-request.schema";

interface Props extends RegisterRequestFormSchema {
  user: string;
}

export const formatSchemaToRegisterBody = (data: Props): IRegisterRequestFormBody => {
  let hoy  = new Date();
  let dd   = String(hoy.getDate()).padStart(2, '0');
  let mm   = String(hoy.getMonth() + 1).padStart(2, '0'); //Enero es 0!
  let yyyy = hoy.getFullYear();

  let hh  = String(hoy.getHours()).padStart(2, '0');
  let min = String(hoy.getMinutes()).padStart(2, '0');
  let ss  = String(hoy.getSeconds()).padStart(2, '0');

  const fechaRegistro = dd + '-' + mm + '-' + yyyy + '-' + hh + ':' + min + ':' + ss;

  return {
    codigoFondo: data.investmentFund,
    codigoParticipe: data.participant,
    codigoApoderado: "0",
    importe: data.investmentAmount.replaceAll(",", ""),
    fechaInversion: data.investmentDate,
    fechaRegistro,
    cantCuotas: data.quotas,
    valorCuota: data.quotaValue.replaceAll(",", ""),
    tipoOperacion: data.operationType,
    comisionesIntermediacion: data.comissions.replaceAll(",", ""),
    montoDepositado: data.depositAmount.replaceAll(",", ""),
    tipoProcAbono: data.paymentOrigin,
    subTipoProcAbono: data.paymentOriginDetails,
    usuarioRegistro: data.user
  };
};


export const formatSchemaToExtraInfo = (data: IGetFundConfigResponse) => {
  return data;
}