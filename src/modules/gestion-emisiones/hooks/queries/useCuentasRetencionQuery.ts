import { useQuery } from "@tanstack/react-query";
import {
  getCuentasRetencion,
  CuentaRetencionResponse,
} from "modules/gestion-emisiones/services/retencion.service";
import {
  invalidBackendResponse,
  reportGestionEmisionesError,
} from "modules/gestion-emisiones/utils/requestError.utils";

export const useCuentasRetencionQuery = (moneda?: string) =>
  useQuery({
    queryKey: ["cuentasRetencion", moneda],
    queryFn: async () => {
      try {
        const response = await getCuentasRetencion(moneda);
        if (response?.success && Array.isArray(response?.data)) {
          return response.data as CuentaRetencionResponse[];
        }
        throw invalidBackendResponse(
          "consultar las cuentas de retención",
          response,
        );
      } catch (error) {
        reportGestionEmisionesError("consulta de cuentas de retención", error);
        throw error;
      }
    },
    enabled: true,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
