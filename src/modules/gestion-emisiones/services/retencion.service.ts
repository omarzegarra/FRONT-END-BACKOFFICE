import httpClient from "@global/providers/HttpProvider/http.service";

export interface CuentaRetencionResponse {
  codigoBanco: string;
  cuenta: string;
  moneda: "SOL" | "USD";
  tipoCuenta: string;
  nombreCortoBanco: string;
  nombreBanco: string;
}

export const getCuentasRetencion = async (moneda?: string) => {
  const params = moneda ? `?moneda=${encodeURIComponent(moneda)}` : "";
  return httpClient<any>(
    `st-emisiones/api/v1/inversionistas/cuentas-retencion${params}`,
    {
      method: "get",
    },
  );
};

export const getTasaRetencion = async (
  ccli01: string,
  codRetencion?: string,
  codPais?: string,
) => {
  const params = new URLSearchParams();
  if (codRetencion) params.set("codRetencion", codRetencion);
  if (codPais) params.set("codPais", codPais);
  const queryStr = params.toString() ? `?${params.toString()}` : "";
  return httpClient<any>(
    `st-emisiones/api/v1/inversionistas/${ccli01}/tasa-retencion${queryStr}`,
    {
      method: "get",
    },
  );
};
