import httpClient from "@global/providers/HttpProvider/http.service";

export const getSeriesEmisor = async (
  moneda: string,
  cemi: string,
  sigla: string,
) => {
  const url = `st-emisiones/api/v1/emisiones/series-emisor?moneda=${moneda}&cemi=${cemi}&sigla=${sigla}`;
  return httpClient<any>(url, {
    method: "get",
  });
};
