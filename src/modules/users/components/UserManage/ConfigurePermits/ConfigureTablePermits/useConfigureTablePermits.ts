import { useMemo, useState } from "react";
import { IPermission } from "../../interfaces/permission-interface";

interface Props {
  localPermissions: IPermission[];
  dataPermissions: IPermission[];
}

export const useConfigureTablePermits = ({
  dataPermissions,
  localPermissions,
}: Props) => {
  const [size, setSize] = useState(5);
  const [page, setPage] = useState(1);

  const totalElements = dataPermissions.length + localPermissions.length;
  const totalPages = Math.ceil(totalElements / size);

  const unionData = useMemo(() => {
    return [
      ...dataPermissions.map((permission) => ({...permission, source: "data"})), 
      ...localPermissions.map((permission) => ({...permission, source: "local"}))
    ];
  }, [dataPermissions, localPermissions]);

  const data = useMemo(() => {
    const start = (page - 1) * size;
    const end = start + size;
    return unionData.slice(start, end);
  }, [unionData, size, page]);

  const handleChangePage = (newPage: number) => {
    setPage(newPage);
  };

  const handleChangeSize = (newSize: number) => {
    setSize(newSize);
  };

  return {
    size,
    page,
    totalElements,
    totalPages,
    handleChangePage,
    handleChangeSize,
    permission: data,
  };
};
