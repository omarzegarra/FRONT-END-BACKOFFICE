import { SavingIcon } from "@global/icons";
import { TableRow } from "@mui/material";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";

export const TableRowAdjustment = () => {
  return (
    <TableRow>
      <CustomTableCell width="364px">
        <div className="flex flex-col font-normal justify-center">
          <h3 className="text-blue-400 text-xs">USD 0.10 - 499.99 USD</h3>
          <span className="text-[#3C4677] text-xs">
            Compra: PEN 0.35 - 1,771.96 PEN (FX:3.5440)
          </span>
          <span className="text-[#3C4677] text-xs">
            Venta: PEN 0.36 - 1,782.46 PEN (FX:3.5650)
          </span>
        </div>
      </CustomTableCell>
      <CustomTableCell width="250px" align="center">
        100
      </CustomTableCell>
      <CustomTableCell width="250px" align="center">
        100
      </CustomTableCell>
      <CustomTableCell width="200px" align="center">
        <button
          type="button"
        >
          <SavingIcon/>
        </button>
      </CustomTableCell>
      <CustomTableCell width="200px" align="center">
        <span className="text-blue-200">3.544</span>
      </CustomTableCell>
      <CustomTableCell width="200px" align="center">
        <span className="text-blue-200">3.565</span>
      </CustomTableCell>
    </TableRow>
  );
};
