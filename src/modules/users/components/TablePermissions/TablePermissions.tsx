import { TrashIcon } from "@global/icons";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { IPermission } from "../UserManage/interfaces/permission-interface";
import { useTablePermissions } from "./useTablePermissions";
import { toast } from "react-toastify";

interface Props {
  permission: IPermission[];
}

export const TablePermissions = ({ permission }: Props) => {

  const { onDeletePermissionData } = useTablePermissions();

  const handleDeletePermission = (perm: IPermission) => {
    if(permission.length === 1) {
      toast.error("Mínimo debe tener un permiso");
      return;
    }
    onDeletePermissionData(perm);
  }

  return (
    <>
      <TableContainer className="overflow-auto lg:max-h-[200px] 2xl:max-h-[400px]">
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
                      className="rounded-[6px] flex items-center justify-center bg-[#FFE1E1] w-10 h-10"
                      type="button"
                      onClick={() => handleDeletePermission(permission)}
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
    </>
  );
};
