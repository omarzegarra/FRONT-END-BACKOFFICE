import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { getUsers } from "../services/users.service";
import { formatUserList } from "../adapter/user-list.adapter";
import { UserFilterSchema } from "../schema/user-filter.schema";
import { formatUserFilter } from "../adapter/user-filter.adapter";
import { useQueryParamasUsersStore } from "../store/useQueryParamsUsersStore";

export const useUsers = () => {

  const bodyRequest = useQueryParamasUsersStore((state) => state.bodyRequest);
  const urlParams = useQueryParamasUsersStore((state) => state.urlParams);

  const resetState = useQueryParamasUsersStore((state) => state.resetState);

  const setBodyRequest = useQueryParamasUsersStore((state) => state.setBodyRequest);

  const setUrlParams = useQueryParamasUsersStore((state) => state.setUrlParams);

  const { page, size } = urlParams;

  const [totalPages, setTotalPages] = useState(0);
  const [totalElement, setTotalElement] = useState(0);

  const { data: users = [], isFetching: isPending } = useQuery({
    queryKey: ["get-users", { page, bodyRequest, size }],
    queryFn: async () => {
      const response = await getUsers(page, size, bodyRequest);
      const users = formatUserList(response.content);

      setTotalPages(response.totalPages);
      setTotalElement(response.totalElements);
      return users;
    },
  });

  const handleFilters = async (filters: UserFilterSchema) => {
    const filter = formatUserFilter(filters);
    setBodyRequest(filter);
    setUrlParams({ page: 1 });
  };

  useEffect(() => {
    return () => {
      resetState();
    }
  }, [])
  

  return {
    users,
    isPending,
    totalPages,
    handleFilters,
    totalElement,
    setUrlParams,
    page,
    size
  };
};
