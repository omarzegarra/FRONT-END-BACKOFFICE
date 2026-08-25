import { TableCell, TableRow } from "@mui/material";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { REPORTE_PAGOS_MASIVOS_TABLE_COLUMNS } from "modules/notarias-proveedores/const/columns.const";

export const ReporteTableColumns = () => (
  <CustomTableHead>
    <TableRow>
      {REPORTE_PAGOS_MASIVOS_TABLE_COLUMNS.map(({ key, label, align, width }) => (
        <TableCell
          key={key}
          align={align}
          sx={{
            backgroundColor: "#EBF7FF",
            color: "#1164E7",
            fontWeight: "500",
            fontSize: "0.8rem",
            borderBottom: "1px solid #B2D0FF",
            ...(width ? { width } : {}),
          }}
        >
          {label}
        </TableCell>
      ))}
    </TableRow>
  </CustomTableHead>
);
