import httpClient from "@global/providers/HttpProvider/http.service";

export const generateZipSMVFondosMutuos = (
  dia: number,
  mes: number,
  anio: number
): Promise<Blob> => {
  return httpClient(`reportes/fondo/smv/reporteZip?dia=${dia}&mes=${mes}&anio=${anio}`, {
    method: "get",
    config: {
      responseType: "blob",
    },
    expectedType: "Blob",
  });
};