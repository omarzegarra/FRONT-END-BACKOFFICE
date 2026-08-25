import { useQuery } from "@tanstack/react-query";
import { getCuentasPatrimonio } from "modules/gestion-emisiones/services/cronograma.service";
import { CuentaPatrimonio } from "modules/gestion-emisiones/types/cronograma.types";
import {
  invalidBackendResponse,
  reportGestionEmisionesError,
} from "modules/gestion-emisiones/utils/requestError.utils";

export const useCuentasPatrimonioQuery = (moneda?: string, enabled = true) =>
  useQuery({
    queryKey: ["cuentasPatrimonio", moneda],
    queryFn: async () => {
      try {
        const response = await getCuentasPatrimonio(moneda);
        if (response?.success && Array.isArray(response?.data)) {
          return response.data as CuentaPatrimonio[];
        }
        throw invalidBackendResponse(
          "consultar las cuentas del patrimonio",
          response,
        );
      } catch (error) {
        reportGestionEmisionesError(
          "consulta de cuentas del patrimonio",
          error,
        );
        throw error;
      }
    },
    enabled,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
