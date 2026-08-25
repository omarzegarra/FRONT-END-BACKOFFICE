import { useMemo, useState, useEffect } from "react";
import { IOfficer } from "../interfaces/officer-interface";
import { useMutation } from "@tanstack/react-query";
import { delteOfficer } from "modules/users/services/users.service";
import { formatDeleteOfficer } from "../adapter/delete-officer.adapter";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { queryClient } from "@global/providers";
import { useUserStore } from "../../UserManage/provider/useUserStore";

interface Props {
  dataOfficerById: IOfficer[];
  localDataOfficer: IOfficer[];
}

export const useListOfficer = ({ dataOfficerById, localDataOfficer }:Props) => {
  const [size, setSize] = useState(5);
  const [page, setPage] = useState(1);

  const totalElements =  dataOfficerById.length + localDataOfficer.length;

  const totalPages = Math.ceil(totalElements / size);

  const setLoader = useLoaderStore(state => state.setLoader);

  const user = useUserStore(state => state.user);

  const unionData = useMemo(() => {
    return [
      ...localDataOfficer.map((officer) => ({ ...officer, source: "local" })),
      ...dataOfficerById.map((officer) => ({ ...officer, source: "data" })),
    ];
  }, [dataOfficerById, localDataOfficer]);

  useEffect(() => {
    setPage(1);
  }, [localDataOfficer.length]);

  const data = useMemo(() => {
    const start = (page - 1) * size;
    const end = start + size;
    return unionData.slice(start, end);
  },[unionData, size, page]);

  const handleChangePage = (newPage: number) => {
    setPage(newPage);
  };

  const handleChangeSize = (newSize: number) => {
    setSize(newSize);
  };

  const { mutateAsync:onDeleteOfficer, isPending } = useMutation({
    mutationKey: ["delete-officer"],
    mutationFn: async (data:IOfficer) => {

      setLoader(true);

      const body = formatDeleteOfficer(data, user.code);

      return delteOfficer(body);
    },
    onSuccess: () => {
      toast.success("Funcionario eliminado correctamente");
      queryClient.invalidateQueries({ queryKey: ["get-officers-by-id"] });
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  })

  return {
    size,
    page,
    totalElements,
    handleChangePage,
    handleChangeSize,
    officer: data,
    totalPages,
    onDeleteOfficer
  };
};
