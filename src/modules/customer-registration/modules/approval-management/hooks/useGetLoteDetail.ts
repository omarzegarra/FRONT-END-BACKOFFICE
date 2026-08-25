import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getLoteDetail } from "../services/approval-management.service";
import { mapLoteDetailToFormat } from "../adapter/approval-management.adapter";

export const useGetLoteDetail = (idLote: number | null) => {
  const [page, setPage] = useState(1);
  const [size] = useState(5);
  const queryClient = useQueryClient();

  const { data, isFetching, isLoading } = useQuery({
    queryKey: ["approval-lote-detail", idLote, page, size],
    queryFn: async () => {
      const raw = await getLoteDetail(idLote, page, size);
      return {
        list: mapLoteDetailToFormat(raw.data.data),
        total: raw.data.total,
        totalPages: raw.data.totalPages,
      };
    },
    enabled: !!idLote,
  });

  const refetchDetail = () => {
    queryClient.invalidateQueries({ queryKey: ["approval-lote-detail", idLote] });
    queryClient.invalidateQueries({ queryKey: ["approval-pending-lotes"] });
  };

  return {
    rows: data?.list ?? [],
    isFetching,
    isLoading,
    totalPages: data?.totalPages ?? 0,
    totalElement: data?.total ?? 0,
    page,
    size,
    setPage,
    refetchDetail,
  };
};
