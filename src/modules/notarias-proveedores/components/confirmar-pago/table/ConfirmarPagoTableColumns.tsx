import { TableCell, TableRow } from "@mui/material";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";

const COLUMNS = [
  { key: "id", label: "N°", align: "center" as const, width: "60px" },
  { key: "proveedor", label: "Proveedor", align: "left" as const },
  { key: "cliente", label: "Cliente a facturar", align: "left" as const },
  { key: "fecha", label: "Fecha", align: "center" as const, width: "120px" },
  { key: "usuario", label: "Usuario", align: "left" as const, width: "120px" },
  { key: "estado", label: "Estado", align: "center" as const, width: "130px" },
  { key: "acciones", label: "Acción", align: "center" as const, width: "100px" },
];

export const ConfirmarPagoTableColumns = () => (
  <CustomTableHead>
    <TableRow>
      {COLUMNS.map(({ key, label, align, width }) => (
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
