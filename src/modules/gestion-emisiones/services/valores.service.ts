import httpClient from "@global/providers/HttpProvider/http.service";
import {
  AsignacionValorRequest,
  AsignacionValorResponse,
  PreviewNemonicoRequest,
  PreviewNemonicoResponse,
} from "../types/asignacionValores.types";

export const getPreviewNemonico = async (params: PreviewNemonicoRequest) => {
  const query = new URLSearchParams({
    emisor: params.emisor,
    moneda: params.moneda,
    instrumento: params.instrumento,
  }).toString();

  return httpClient<PreviewNemonicoResponse>(
    `st-emisiones/api/v1/emisiones/preview-nemonico?${query}`,
    {
      method: "get",
    },
  );
};

export const getInversionistasPorNemonico = async (nemonico: string) => {
  return httpClient<AsignacionValorResponse>(
    `st-emisiones/api/v1/emisiones/${nemonico}/inversionistas`,
    {
      method: "get",
    },
  );
};

export const postTransferirValor = async (
  nemonico: string,
  payload: {
    codigoClienteOrigen: number;
    codigoClienteDestino: number;
    cantidad: number;
    motivo?: string;
  },
) => {
  return httpClient<any>(`st-emisiones/api/v1/valores/${nemonico}/transferir`, {
    method: "post",
    body: payload,
  });
};
