import { TableRow } from "@mui/material";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { DEFAULT_COLUMNS_ADJUSTMENT } from "modules/currencies/adjustment/const";
import { TableRowAdjustment } from "./TableRowAdjustment";

export const TableAdjustment = () => {
  return (
    <CustomTableContainer data={[]}>
      <CustomTableHead>
        <TableRow className="rounded-lg">
          {DEFAULT_COLUMNS_ADJUSTMENT.map((col) => (
            <CustomTableCell key={col.id} align="center" width={col.width}>
              {col.label}
            </CustomTableCell>
          ))}
        </TableRow>
      </CustomTableHead>
      <CustomTableBody>
        <TableRowAdjustment />
      </CustomTableBody>
    </CustomTableContainer>
  );
};
