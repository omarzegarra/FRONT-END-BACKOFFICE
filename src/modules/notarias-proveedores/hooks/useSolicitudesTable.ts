import { useSolicitudesParams } from "../store/useSolicitudesParams";
import { useGetSolicitudesQuery } from "./useGetSolicitudesQuery";

export const useSolicitudesTable = () => {
  const bodyRequest = useSolicitudesParams((s) => s.bodyRequest);
  const pagination = useSolicitudesParams((s) => s.pagination);
  const setPagination = useSolicitudesParams((s) => s.setPagination);

  const { data, totalItems, isFetching } = useGetSolicitudesQuery(bodyRequest, pagination);

  return {
    data,
    totalItems,
    isFetching,
    page: pagination.page,
    size: pagination.size,
    setPagination,
  };
};
