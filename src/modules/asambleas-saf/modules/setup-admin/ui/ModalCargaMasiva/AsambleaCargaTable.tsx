import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { IAsambleaLogResp } from "../../interface/setup-asamblea.interface";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { TableRow } from "@mui/material";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CheckAproveIcon } from "@global/icons/CheckAproveIcon";
import { CancelCircleIcon } from "@global/icons";
import { HEADERCOL_ASAMBLEA_CARGA_TABLE } from "../../const";

interface IAsambleaCargaTableProps {
  dataCarga: IAsambleaLogResp[];
}

export const AsambleaCargaTable = ({ dataCarga }: IAsambleaCargaTableProps) => {
  return (
    <CustomTableContainer data={dataCarga}>
      <CustomTableHead>
        <TableRow>
          {HEADERCOL_ASAMBLEA_CARGA_TABLE.map((col) => (
            <CustomTableCell
              align='center'
              width={col.width}
              key={col.id}>
              {col.label}
            </CustomTableCell>
          ))}
        </TableRow>
      </CustomTableHead>
      <CustomTableBody>
        {dataCarga.map((row) => (
          <TableRow key={row.nroRegistro}>
            <CustomTableCell align='center' width={"50px"}>
              {row.nroRegistro}
            </CustomTableCell>
            <CustomTableCell width={"100px"}>
              <div className="flex items-center justify-center">
                {row.esCorrecto
                  ? <CheckAproveIcon iconColor={"#12AC59"} size={28} />
                  : <CancelCircleIcon color={"#c82b2b"} size={28} />
                }
              </div>

            </CustomTableCell>
            <CustomTableCell align='center' width={"100px"}>{row.asambleaDto.codFon}</CustomTableCell>
            <CustomTableCell align='center' width={"500px"}>
              {row.observaciones == ""
                ? 'Validado correctamente.' 
                : row.observaciones
              }
            </CustomTableCell>
          </TableRow>
        ))}
      </CustomTableBody>
    </CustomTableContainer>
  );
};
