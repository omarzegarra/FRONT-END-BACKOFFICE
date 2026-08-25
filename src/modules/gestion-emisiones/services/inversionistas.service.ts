import httpClient from "@global/providers/HttpProvider/http.service";

export const getInversionistas = async (
  nombre?: string,
  esta01?: string,
  moneda?: "PEN" | "USD",
  conCuentaActiva?: boolean,
) => {
  const params = new URLSearchParams();
  const criterio = nombre?.trim();

  if (criterio) {
    if (/^\d{1,5}$/.test(criterio)) {
      params.set("ccli01", criterio);
    } else {
      params.set("nombre", criterio);
    }
  }
  if (esta01) params.set("esta01", esta01);
  if (moneda) params.set("moneda", moneda);
  if (conCuentaActiva) params.set("conCuentaActiva", "true");
  const qs = params.toString();
  const url = qs
    ? `st-emisiones/api/v1/inversionistas?${qs}`
    : `st-emisiones/api/v1/inversionistas`;

  return httpClient<any>(url, {
    method: "get",
  });
};
