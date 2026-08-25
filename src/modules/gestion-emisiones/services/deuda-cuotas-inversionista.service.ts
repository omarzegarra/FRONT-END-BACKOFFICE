import httpClient from "@global/providers/HttpProvider/http.service";
import type { DeudaCuotaInversionistaResponse } from "modules/gestion-emisiones/types/patrimonioPosicion.types";

interface DeudaCuotasApiResponse {
  success: boolean;
  message: string;
  data?: DeudaCuotaInversionistaResponse[];
}

export const getDeudaCuotasInversionista = async (
  ccli01: string,
  nemonico: string,
  version?: number | null,
) =>
  httpClient<DeudaCuotasApiResponse>(
    `st-emisiones/api/v1/inversionistas/${encodeURIComponent(ccli01)}/deuda-cuotas?nemonico=${encodeURIComponent(nemonico)}${version == null ? "" : `&version=${version}`}`,
    { method: "get" },
  );
