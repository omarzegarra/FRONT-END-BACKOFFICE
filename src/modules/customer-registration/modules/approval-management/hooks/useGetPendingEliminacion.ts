import { useQuery } from "@tanstack/react-query";
import { useApprovalStore } from "../store/useApprovalStore";
import { getPendingEliminacionList } from "../services/approval-management.service";
import { mapPendingIndividualToFormat } from "../adapter/approval-management.adapter";
import { useApprovalPermissions } from "./useApprovalPermissions";

export const useGetPendingEliminacion = () => {
  const eliminacionParams = useApprovalStore((state) => state.eliminacionParams);
  const setEliminacionPage = useApprovalStore((state) => state.setEliminacionPage);

  const { codUsuario, codModulo, codOpcion } = useApprovalPermissions();

  const { data, isFetching, isLoading } = useQuery({
    queryKey: ["approval-pending-eliminacion", { ...eliminacionParams }],
    queryFn: async () => {
      const raw = await getPendingEliminacionList(eliminacionParams, { codUsuario, codModulo, codOpcion });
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
    setUrlPage: setEliminacionPage,
    page: eliminacionParams.page,
    size: eliminacionParams.size,
  };
};
