import { IShareCardResponse } from "../interface/response/share-card.interface";
import { IShareCard } from "../interface/share-card.interface";

export const formatShareCardAdapter = (
  data: IShareCardResponse
): IShareCard => {
  return {
    cards: data.fichas.map((card) => ({
      company: card.codigoEmpresa,
      key: card.clave,
      link: card.ruta,
      companyName: card.descripcionEmpresa,
      color: card.codigoColor,
      description: card.descripcionFicha
    })),
  };
};
