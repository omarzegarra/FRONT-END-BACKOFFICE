import { ILetterListResponse } from "../interfaces/response/letter.interface";
import { LetterSchema } from "../schemas/letter.schema";

export const formatCardsListResponse = (payload: ILetterListResponse): LetterSchema => {
  return {
    cardCode: payload.codCarta ?? "",
    ValueCode: payload.codValor ?? "",
    lastModified: payload.fecUltModif ?? "",
    mnemonic: payload.memotecnico ?? "",
    isin: payload.isin ?? "",
  };
};