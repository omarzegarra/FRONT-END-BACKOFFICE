import httpClient from "@global/providers/HttpProvider/http.service";
import { IBodyListaTransRequest } from "../interfaces/request/lista-transferencia.interface";
import { IListarTransResponse } from "../interfaces/response/listar-transferencia.interface";
import { IBodyCustomersRequest } from "modules/values/interfaces/request/customers-company.interface";
import { ICustomerByCompanyResponse } from "modules/values/interfaces/response/customers-company.interface";

export const getListaTransferencias = (
  body: IBodyListaTransRequest | {},
  page?: number,
  size?: number
): Promise<IListarTransResponse> => {
  const numberPage = page ? `page=${page}` : "page=1";
  const numberSize = size ? `&size=${size}` : "&size=5";

  const filter = numberPage + numberSize;

  return httpClient(`transferencias/lista?${filter}`, {
    method: "post",
    body,
  });
};

export const descargarImagenDeposito = async (idTransaccion: number) => {
  const { data: blob, headers } = await httpClient<{
    data: Blob;
    headers: Record<string, string>;
  }>("transferencias/get-deposito-img", {
    method: "get",
    config: {
      params: { idTransaccion },
      responseType: "blob",
    },
    expectedType: "Blob",
  });

  //TODO: Revisar si es necesario el manejo de errores
  // Detectar si en vez de imagen vino un error en JSON
  const contentType = headers["content-type"];
  if (contentType?.includes("application/json")) {
    const text = await blob.text();
    const json = JSON.parse(text);
    throw new Error(json.message || "Error desconocido");
  }

  // Obtener filename
  const contentDisposition = headers["content-disposition"];
  let filename = "imagen-deposito.jpg";

  if (contentDisposition) {
    const match = contentDisposition.match(/filename="?([^"]+)"?/);
    if (match && match[1]) {
      filename = match[1];
    }
  } else if (headers["x-filename"]) {
    filename = headers["x-filename"];
  }

  const blobUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = blobUrl;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(blobUrl);
};

export const obtenerImagenDeposito = async (idTransaccion: number) => {
  const { data: blob, headers } = await httpClient<{
    data: Blob;
    headers: Record<string, string>;
  }>("transferencias/get-deposito-img", {
    method: "get",
    config: {
      params: { idTransaccion },
      responseType: "blob",
    },
    expectedType: "Blob",
  });

  const contentType = headers["content-type"];
  if (contentType?.includes("application/json")) {
    const text = await blob.text();
    const json = JSON.parse(text);
    throw new Error(json.message || "Error desconocido");
  }

  const blobUrl = URL.createObjectURL(blob);
  return { blobUrl, tipo: contentType };
};

export const getCodCliente = (
  body: IBodyCustomersRequest
): Promise<ICustomerByCompanyResponse> => {
  return httpClient("/utilitario/clientes", {
    method: "post",
    body,
  });
};

