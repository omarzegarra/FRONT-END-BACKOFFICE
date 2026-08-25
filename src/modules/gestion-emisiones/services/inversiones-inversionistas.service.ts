import httpClient from "@global/providers/HttpProvider/http.service";

export const getInversionesInversionista = async (
  ccli01: string,
  esta01?: string,
  moneda?: "PEN" | "USD",
) => {
  const params = new URLSearchParams();
  if (esta01) params.set("esta01", esta01);
  if (moneda) params.set("moneda", moneda);
  const qs = params.toString();
  const url = qs
    ? `st-emisiones/api/v1/inversionistas/${ccli01}/inversiones?${qs}`
    : `st-emisiones/api/v1/inversionistas/${ccli01}/inversiones`;

  return httpClient<any>(url, {
    method: "get",
  });
};

export const getCuponesInversionista = async (
  ccli01: string,
  moneda?: string,
) => {
  const qs = moneda ? `?moneda=${encodeURIComponent(moneda)}` : "";
  return httpClient<any>(
    `st-emisiones/api/v1/inversionistas/${ccli01}/cupones${qs}`,
    {
      method: "get",
    },
  );
};
