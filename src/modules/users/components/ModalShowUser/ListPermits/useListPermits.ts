import { useQuery } from "@tanstack/react-query";
import {
  getModuleById,
  getPermissionById,
  getPermissions,
} from "modules/users/services/users.service";
import { useForm } from "react-hook-form";
import { useUserStore } from "../../UserManage/provider/useUserStore";
import { selectAdapterModule } from "../adarpet/format-select-options.adapter";
import { useEffect, useState } from "react";
import { formatListPermissionsAdapter } from "../adarpet/format-list-permissions.adapter";

export const useListPermits = () => {

  const [page, setPage] = useState(1);
  const [size, setSize] = useState(5);
  const [totalElements, setTotalElements] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const { control, watch } = useForm<{ module: string }>({
    defaultValues: {
      module: "",
    },
  });

  const moduleWatch = watch("module");

  const user = useUserStore((state) => state.user);

  const { data:dataModules=[], isFetching:isFetchingModules } = useQuery({
    queryKey: ["getModules", { user: user.code }],
    queryFn: async() => {

      const options = await getModuleById(user.code);
      const data = selectAdapterModule(options);

      return data;
    },
  });

  const { data: dataPermissions=[], isFetching: isFetchingPermissions } = useQuery(
    {
      queryKey: ["getPermissions", {user: user.code, page, size, moduleWatch}],
      queryFn:  async() => {

        const response = await getPermissionById(user.code, page, size, moduleWatch);

        setTotalElements(response.totalElements);
        setTotalPages(response.totalPages);

        const permissions = formatListPermissionsAdapter(response.content);

        return permissions;
      },
    }
  );

  useEffect(() => {
    setPage(1);
  }, [moduleWatch])

  useEffect(() => {
    setPage(1);
  }, [size]);
  

  return {
    control,
    dataPermissions,
    isFetchingPermissions,
    dataModules,
    isFetchingModules,
    size,
    totalElements,
    totalPages,
    page,
    setPage,
    setSize
  };
};
