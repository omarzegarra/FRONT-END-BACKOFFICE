import { LettersListSchema } from "../schemas/letter.schema";

export const formatLettersListRequest = ({ codCarta, codEmpresa }: { codCarta: string; codEmpresa: string; }): LettersListSchema => {
  return {
    companyCode: codEmpresa ?? "",
    cardCode: codCarta ?? "",
  };
};