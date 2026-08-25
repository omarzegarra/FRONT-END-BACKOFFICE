import httpClient from "@global/providers/HttpProvider/http.service";

export const getLiquidityIndex = (fileDate: string): Promise<Blob> => {
  return httpClient("reportes/conasev/indiceLiquidez", {
    method: "post",
    body: {
      fecha: fileDate,
    },
    config: {
      responseType: "blob",
    },
  });
};
