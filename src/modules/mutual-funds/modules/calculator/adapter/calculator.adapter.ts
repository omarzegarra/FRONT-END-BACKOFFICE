import { IRedemptionCalculatorBody } from "../interfaces/calculator.interface";
import { CalculatorFormSchema } from "../schema/calculator.schema";

export const formatSchemaToRedemptionCalculatorBody = (data: CalculatorFormSchema): IRedemptionCalculatorBody => {
  return {
    codigoParticipe: data.participant,
    codigoFondo: data.investmentFund,
    importeNeto: data.netAmount,
    numeroCuotas: 0,
  };
};