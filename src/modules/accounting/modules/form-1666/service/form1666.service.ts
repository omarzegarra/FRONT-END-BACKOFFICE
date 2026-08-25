import httpClient from "@global/providers/HttpProvider/http.service";

export const generateFromExcel = (
  body: FormData
): Promise<{ data: Blob; headers: Record<string, string> }> => {
  return httpClient("reportes/form-1666/generar-from-excel", {
    method: "post",
    body,
    config: {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      responseType: "blob",
    },
    expectedType: "Blob",
  });
};

export const generateFromForm = (
  year: string,
  month: string
): Promise<{ data: Blob; headers: Record<string, string> }> => {
  return httpClient("reportes/form-1666/generar", {
    method: "post",
    body: {
      anio: year,
      mes: month
    },
    config: {
      headers: {
        "Content-Type": "application/json",
      },
      responseType: "blob",
    },
    expectedType: "Blob",
  });
};
