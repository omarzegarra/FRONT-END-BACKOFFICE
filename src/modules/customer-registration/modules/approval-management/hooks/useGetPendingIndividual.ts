import { useQuery } from "@tanstack/react-query";
import { useApprovalStore } from "../store/useApprovalStore";
import { getPendingIndividualList } from "../services/approval-management.service";
import { mapPendingIndividualToFormat } from "../adapter/approval-management.adapter";
import { useApprovalPermissions } from "./useApprovalPermissions";

// Este hook se llama desde 3 lugares (Container para el badge, la tabla, y el
// modal de detalle) -- por eso total/totalPages NUNCA deben vivir en un
// useState local (cada instancia tendría el suyo, y solo la que de verdad
// ejecuta el queryFn lo actualiza -- las otras se quedan en 0). Se leen
// directo del `data` cacheado por React Query, así las 3 instancias siempre
// ven el mismo valor sin importar cuál montó primero.
export const useGetPendingIndividual = () => {
  const individualParams = useApprovalStore((state) => state.individualParams);
  const setIndividualPage = useApprovalStore((state) => state.setIndividualPage);

  const { codUsuario, codModulo, codOpcion } = useApprovalPermissions();

  const { data, isFetching, isLoading } = useQuery({
    queryKey: ["approval-pending-individual", { ...individualParams }],
    queryFn: async () => {
      const raw = await getPendingIndividualList(individualParams, { codUsuario, codModulo, codOpcion });
      return {
        list: mapPendingIndividualToFormat(raw.data.data),
        total: raw.data.total,
        totalPages: raw.data.totalPages,
      };
    },
    enabled: !!codUsuario && !!codModulo && !!codOpcion,
  });

  return {
    pendingList: data?.list ?? [],
    isFetching,
    isLoading,
    totalPages: data?.totalPages ?? 0,
    totalElement: data?.total ?? 0,
    setUrlPage: setIndividualPage,
    page: individualParams.page,
    size: individualParams.size,
  };
};
