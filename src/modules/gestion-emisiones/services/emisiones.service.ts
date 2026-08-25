import httpClient from "@global/providers/HttpProvider/http.service";

const INSTRUMENTO_FILTER_CODES: Record<string, string> = {
  W: "W",
  "BONO DE TITULIZACION": "W",
  "BONOS TITULIZADOS": "W",
  Q: "Q",
  ICP: "Q",
  D: "D",
  "BONO DE DESCUENTO": "D",
  "BONOS DE DESCUENTO": "D",
  DESCUENTO: "D",
  DESCUENTOS: "D",
};

const normalizarInstrumento = (instrumento?: string): string | undefined => {
  if (!instrumento) return undefined;

  const clave = instrumento
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toUpperCase();

  return INSTRUMENTO_FILTER_CODES[clave];
};

export const getEmisiones = async (
  codsubg: string,
  pagina: number = 1,
  fila: number = 8,
  estado?: string,
  moneda?: string,
  tipoInstrumento?: string,
  orden?: "ASC" | "DESC",
) => {
  const instrumento = normalizarInstrumento(tipoInstrumento);

  return httpClient<any>("st-emisiones/api/v1/emisiones", {
    method: "get",
    params: {
      codsubg,
      pagina,
      fila,
      ...(estado ? { estado } : {}),
      ...(moneda ? { moneda } : {}),
      ...(instrumento ? { tipoInstrumento: instrumento } : {}),
      ...(orden ? { orden } : {}),
    },
  });
};

export const postEmision = async (payload: any) => {
  return httpClient<any>("st-emisiones/api/v1/emisiones", {
    method: "post",
    body: payload,
  });
};

export const getDescargarPlantillaCorilActual = async (nemonico: string) => {
  return httpClient<{ data: Blob; headers: any; status: number }>(
    `st-emisiones/api/v1/emisiones/${nemonico}/cronograma-coril/plantilla`,
    {
      method: "get",
      expectedType: "Blob",
    },
  );
};

export const postDescargarPlantillaCoril = async (datosEmision: any) => {
  return httpClient<{ data: Blob; headers: any; status: number }>(
    "st-emisiones/api/v1/emisiones/cronograma-coril/plantilla",
    {
      method: "post",
      body: datosEmision,
      expectedType: "Blob",
    },
  );
};

export const postLeerExcelCoril = async (
  archivo: File,
  totalEmision: number,
) => {
  const formData = new FormData();
  formData.append("archivo", archivo);
  formData.append("totalEmision", String(totalEmision));
  return httpClient<any>(
    "st-emisiones/api/v1/emisiones/cronograma-coril/leer-excel",
    {
      method: "post",
      body: formData,
      config: { headers: { "Content-Type": undefined } },
    },
  );
};
