import httpClient from "@global/providers/HttpProvider/http.service";

export const getEmisores = async (filters?: { nombre?: string }) => {
  const params: string[] = [];
  if (filters?.nombre)
    params.push(`nombre=${encodeURIComponent(filters.nombre)}`);
  const qs = params.length ? `?${params.join("&")}` : "";
  return httpClient<any>(`st-emisiones/api/v1/emisores${qs}`, {
    method: "get",
  });
};

export const getEmisorByCodigo = async (codigo: string) => {
  return httpClient<any>(
    `st-emisiones/api/v1/emisores/${encodeURIComponent(codigo)}`,
    {
      method: "get",
    },
  );
};
