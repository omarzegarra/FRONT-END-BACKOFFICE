import { Checkbox, TableCell, TableRow } from "@mui/material";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { PAGO_MASIVO_TABLE_COLUMNS } from "modules/notarias-proveedores/const/columns.const";

interface Props {
  allChecked: boolean;
  indeterminate: boolean;
  onSelectAll: (checked: boolean) => void;
}

export const PagoMasivoTableColumns = ({ allChecked, indeterminate, onSelectAll }: Props) => (
  <CustomTableHead>
    <TableRow>
      <TableCell
        align="center"
        padding="checkbox"
        sx={{
          backgroundColor: "#EBF7FF",
          borderBottom: "1px solid #B2D0FF",
        }}
      >
        <Checkbox
          color="primary"
          indeterminate={indeterminate}
          checked={allChecked}
          onChange={(e) => onSelectAll(e.target.checked)}
        />
      </TableCell>
      {PAGO_MASIVO_TABLE_COLUMNS.map(({ key, label, align, width }) => (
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
