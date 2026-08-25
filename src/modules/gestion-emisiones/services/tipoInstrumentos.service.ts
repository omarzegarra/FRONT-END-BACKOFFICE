import httpClient from "@global/providers/HttpProvider/http.service";

export const getTiposInstrumentos = async (nombre?: string) => {
  const url = nombre
    ? `st-emisiones/api/v1/emisiones/tipos-instrumentos?nombre=${nombre}`
    : `st-emisiones/api/v1/emisiones/tipos-instrumentos`;
  return httpClient<any>(url, {
    method: "get",
  });
};
