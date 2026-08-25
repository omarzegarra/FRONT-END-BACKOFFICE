import { useQuery } from "@tanstack/react-query";
import { useApprovalStore } from "../store/useApprovalStore";
import { getPendingLotesList } from "../services/approval-management.service";
import { mapPendingLotesToFormat } from "../adapter/approval-management.adapter";
import { useApprovalPermissions } from "./useApprovalPermissions";

// Igual que useGetPendingIndividual: se llama desde el Container (badge) y
// la tabla -- total/totalPages se leen del `data` cacheado, nunca de un
// useState local, para que ambas instancias siempre coincidan.
export const useGetPendingLotes = () => {
  const loteParams = useApprovalStore((state) => state.loteParams);
  const setLotePage = useApprovalStore((state) => state.setLotePage);

  const { codUsuario, codModulo, codOpcion } = useApprovalPermissions();

  const { data, isFetching, isLoading } = useQuery({
    queryKey: ["approval-pending-lotes", { ...loteParams }],
    queryFn: async () => {
      const raw = await getPendingLotesList(loteParams, { codUsuario, codModulo, codOpcion });
      return {
        list: mapPendingLotesToFormat(raw.data.data),
        total: raw.data.total,
        totalPages: raw.data.totalPages,
      };
    },
    enabled: !!codUsuario && !!codModulo && !!codOpcion,
  });

  return {
    loteList: data?.list ?? [],
    isFetching,
    isLoading,
    totalPages: data?.totalPages ?? 0,
    totalElement: data?.total ?? 0,
    setUrlPage: setLotePage,
    page: loteParams.page,
    size: loteParams.size,
  };
};
