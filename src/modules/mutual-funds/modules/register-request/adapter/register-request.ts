import { IRegisterRequestFormBody } from "../interfaces/register-request.interface";
import { RegisterRequestFormSchema } from "../schema/register-request.schema";

interface Props extends RegisterRequestFormSchema {
  user: string;
}

export const formatSchemaToRegisterBody = (data: Props): IRegisterRequestFormBody => {
  return {
    codigoFondo: data.investmentFund,
    codigoParticipe: data.participant,
    codigoApoderado: "0",
    importe: data.investmentAmount.replaceAll(",", ""),
    usuarioRegistro: data.user
  };
};

