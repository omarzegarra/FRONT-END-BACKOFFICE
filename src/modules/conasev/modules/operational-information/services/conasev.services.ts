import httpClient from "@global/providers/HttpProvider/http.service";

export const generateZip = (
  dia: number,
  mes: number,
  anio: number
): Promise<Blob> => {
  return httpClient(`reportes/smv/generarZip?dia=${dia}&mes=${mes}&anio=${anio}`, {
    method: "get",
    config: {
      responseType: "blob",
    },
  });
};
