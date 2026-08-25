import httpClient from "@global/providers/HttpProvider/http.service"

export const getIntermediateAmounts = (fileDate: string): Promise<{ data: Blob; headers: Record<string, string> }> => {
  return httpClient("reportes/conasev/montosIntermediados", {
    method: "post",
    body: {
      fecha: fileDate,
    },
    config: {
      responseType: "blob",
    },
    expectedType: "Blob",
  })
}