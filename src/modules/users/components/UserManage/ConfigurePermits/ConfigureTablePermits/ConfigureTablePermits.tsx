import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { IPermission } from "../../interfaces/permission-interface";
import { TrashIcon } from "@global/icons";
import { LocalPagination } from "@ui/Atoms/LocalPagination/LocalPagination";
import { LocalElementSelect } from "@ui/Atoms/LocalElementSelect/LocalElementSelect";
import { useConfigureTablePermits } from "./useConfigureTablePermits";

interface ConfigureTablePermitsProps {
  localPermission: IPermission[];
  dataPetmission: IPermission[];
  onDeletePemissionData: (permission: IPermission) => void;
  onDeletePemissionLocal: (permission: IPermission) => void;
}

export const ConfigureTablePermits = ({
  localPermission,
  dataPetmission,
  onDeletePemissionData,
  onDeletePemissionLocal,
}: ConfigureTablePermitsProps) => {

  const { permission, totalElements, page, size, handleChangeSize, handleChangePage, totalPages } = useConfigureTablePermits({ dataPermissions: dataPetmission, localPermissions: localPermission });

  return (
    <>
      <h3 className="font-bold text-[20px] text-blue-400 2xl:text-[32px] my-[30px]">
        Listado de permisos
      </h3>
      <TableContainer className="overflow-auto">
        <Table>
          <TableHead className="bg-skyblue-800">
            <TableRow>
              <TableCell className="border-none w-[67px]" align="center">
                Módulo
              </TableCell>
              <TableCell className="border-none w-[60px]" align="center">
                Menú
              </TableCell>
              <TableCell className="border-none w-[56px]" align="center">
                Opción
              </TableCell>
              <TableCell className="border-none w-[124px]" align="center">
                Empresa
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {permission.map((permission, key) => (
              <TableRow key={key}>
                <TableCell
                  className="p-0 py-4 text-xs lg:text-sm lg:p-4"
                  align="center"
                >
                  {permission.module.label}
                </TableCell>
                <TableCell
                  className="p-0 py-4 text-xs lg:text-sm lg:p-4"
                  align="center"
                >
                  {permission.menu.label}
                </TableCell>
                <TableCell
                  className="p-0 py-4 text-xs lg:text-sm lg:p-4"
                  align="center"
                >
                  {permission.option.label}
                </TableCell>
                <TableCell className="p-0 py-4 text-xs lg:text-sm lg:p-4">
                  <div className="flex justify-between items-center gap-x-2">
                    <span className="text-center">
                      {permission.company.label}
                    </span>
                    <button
                      className="rounded-[6px] flex items-center justify-center bg-[#FFE1E1] w-10 h-10 shrink-0"
                      type="button"
                      onClick={() => {

                        const {source, ...permissionWithoutSource} = permission;

                        source === "data"
                          ? onDeletePemissionData(permissionWithoutSource)
                          : onDeletePemissionLocal(permissionWithoutSource);
                      }}
                    >
                      <TrashIcon className="text-[18px] text-[#E60000]" />
                    </button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <div className="flex justify-between mt-[30px]">
        <LocalElementSelect
          size={size}
          totalElement={totalElements}
          onChangeSelect={handleChangeSize}
        />
        <LocalPagination
          onPagination={handleChangePage}
          currentPage={page}
          totalPages={totalPages}
        />
      </div>
    </>
  );
};
