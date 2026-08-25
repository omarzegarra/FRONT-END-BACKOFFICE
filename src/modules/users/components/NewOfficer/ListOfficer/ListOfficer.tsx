import { TrashIcon, TimerIcon } from "@global/icons";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
} from "@mui/material";
import { IOfficer } from "../interfaces/officer-interface";
import { useListOfficer } from "./useListOfficer";
import { LocalElementSelect } from "@ui/Atoms/LocalElementSelect/LocalElementSelect";
import { LocalPagination } from "@ui/Atoms/LocalPagination/LocalPagination";

interface Props {
  dataOfficerById: IOfficer[];
  localOfficer: IOfficer[];
  deleteOfficer: (officer: IOfficer) => void;
}

export const ListOfficer = ({
  dataOfficerById,
  localOfficer,
  deleteOfficer,
}: Props) => {
  const { officer, size, totalElements, handleChangePage, handleChangeSize, page, totalPages, onDeleteOfficer } = useListOfficer({
    dataOfficerById,
    localDataOfficer: localOfficer,
  });

  return (
    <>
      <h3 className="font-bold text-[20px] text-blue-400 2xl:text-[32px] my-[30px]">
        Funcionarios Asignados
      </h3>
      <TableContainer className="overflow-auto">
        <Table>
          <TableHead className="bg-skyblue-800">
            <TableRow>
              <TableCell
                className="border-none w-[67px] text-xs lg:text-sm"
                align="center"
              >
                Empresa
              </TableCell>
              <TableCell
                className="border-none w-[130px] text-xs lg:text-sm"
                align="center"
              >
                Funcionario
              </TableCell>
              <TableCell
                className="border-none w-[93px] text-xs lg:text-sm"
                align="center"
              >
                Perfil
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {officer.map((of, index) => (
              <TableRow
                key={index}
                sx={
                  of.source === "local"
                    ? { backgroundColor: "#EFF6FF" }
                    : undefined
                }
              >
                <TableCell
                  className="p-0 py-4 text-xs lg:text-sm lg:p-4"
                  align="center"
                >
                  {of.company.label}
                </TableCell>
                <TableCell
                  className="p-0 py-4 text-xs lg:text-sm lg:p-4"
                  align="center"
                >
                  {of.officer.label}
                </TableCell>
                <TableCell className="p-0 py-4 text-xs lg:text-sm lg:p-4">
                  <div className="flex justify-between items-center relative">
                    <div className="flex items-center gap-x-1">
                      <span>{of.profile.label}</span>
                      {of.source === "local" && (
                        <Tooltip title="Pendiente de guardar" arrow placement="top">
                          <span className="inline-flex">
                            <TimerIcon className="text-blue-400 text-[15px]" />
                          </span>
                        </Tooltip>
                      )}
                    </div>
                    <button
                      className="rounded-[6px] shrink-0 flex items-center justify-center bg-[#FFE1E1] lg:w-10 lg:h-10"
                      onClick={() => {
                        const { source, ...officer } = of;
                        source === "local" ? deleteOfficer(officer) : onDeleteOfficer(officer);
                      }}
                      type="button"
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
