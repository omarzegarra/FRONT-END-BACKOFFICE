import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { IMassiveUploadFormatResponse } from "../interfaces/related-management.interface";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";

interface Props {
  uploadMassiveData: IMassiveUploadFormatResponse;
  onClose: () => void;
}

const COLUMS = [
  { id: "row", label: "Fila" },
  { id: "column", label: "Columna" },
  { id: "error", label: "Error" },
];

const UPDATED_COLUMNS = [
  { id: "row", label: "Fila" },
  { id: "documentNumber", label: "N° Documento" },
  { id: "name", label: "Nombre / Razón social" },
];

export const ModalMassiveSecondSteps = ({
  uploadMassiveData,
  onClose,
}: Props) => {
  return (
    <Box sx={{paddingTop: "30px"}}>
      <ul className="w-full grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
        <li className="flex justify-between items-center px-4 py-2 border-l-4 border-blue-500 text-sm text-black">
          <span>Total de Filas:</span>
          <span className="font-medium">{uploadMassiveData?.totalRows}</span>
        </li>
        <li className="flex justify-between items-center px-4 py-2 border-l-4 border-green-500 text-sm text-black">
          <span>Nuevas enviadas a aprobación:</span>
          <span className="font-medium">{uploadMassiveData?.inserted}</span>
        </li>
        <li className="flex justify-between items-center px-4 py-2 border-l-4 border-amber-500 text-sm text-black">
          <span>Modificadas enviadas a aprobación:</span>
          <span className="font-medium">{uploadMassiveData?.updated}</span>
        </li>
        <li className="flex justify-between items-center px-4 py-2 border-l-4 border-gray-400 text-sm text-black">
          <span>Sin cambios:</span>
          <span className="font-medium">{uploadMassiveData?.unchanged}</span>
        </li>
        <li className="flex justify-between items-center px-4 py-2 border-l-4 border-red-500 text-sm text-black">
          <span>Filas omitidas (error):</span>
          <span className="font-medium">{uploadMassiveData?.skipped}</span>
        </li>
      </ul>

      <TableContainer
        sx={{
          paddingBottom: "20px",
          overflowX: "auto",
          "&::-webkit-scrollbar": {
            height: "18px",
          },
          "&::-webkit-scrollbar-track": {
            background: "#74C947",
            borderRadius: "10px",
            height: "18px",
          },
          "&::-webkit-scrollbar-thumb": {
            background: "#FFFFFF",
            borderRadius: "20px",
            border: "2px solid transparent",
            backgroundClip: "content-box",
          },
        }}
      >
        <Table>
          <TableHead>
            <TableRow className="bg-[#EBF7FF]">
              {COLUMS.map((column) => (
                <TableCell
                  key={column.id}
                  align="center"
                  className="text-sm sm:text-base font-medium"
                >
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {[...(uploadMassiveData?.validationErrors ?? []), ...(uploadMassiveData?.insertionErrors ?? [])].map((row) => (
              <TableRow key={`${row.row}-${row.field}`}>
                <TableCell align="center">{row.row}</TableCell>
                <TableCell align="center">{row.field}</TableCell>
                <TableCell align="center">{row.message}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {(uploadMassiveData?.updatedRows?.length ?? 0) > 0 && (
        <>
          <p className="text-sm font-medium text-black mb-2">
            Filas identificadas como actualización (ya existía un vínculo con esos mismos datos):
          </p>
          <TableContainer sx={{ paddingBottom: "20px", overflowX: "auto" }}>
            <Table>
              <TableHead>
                <TableRow className="bg-amber-50">
                  {UPDATED_COLUMNS.map((column) => (
                    <TableCell
                      key={column.id}
                      align="center"
                      className="text-sm sm:text-base font-medium"
                    >
                      {column.label}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {uploadMassiveData.updatedRows.map((row) => (
                  <TableRow key={row.row}>
                    <TableCell align="center">{row.row}</TableCell>
                    <TableCell align="center">{row.documentNumber}</TableCell>
                    <TableCell align="center">{row.name}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </>
      )}

      <CustomButton className="w-full" onClick={onClose}>
        Cerrar
      </CustomButton>
    </Box>
  );
};
