import { TableBody, TableCell, TableRow } from "@mui/material";
import { TypeOperationBox } from "../../TypeOperationBox";
import { EyeIcon } from "@global/icons";

export const TableRiskRow = () => {
  return (
    <TableBody sx={{ backgroundColor: "#FFFFFF" }}>
      {Array.from({ length: 5 }).map((_, index) => (
        <TableRow key={index}>
          <TableCell align="center">02/03/2025 11:13:00</TableCell>
          <TableCell align="center">nrodriguez</TableCell>
          <TableCell align="center">Nilsa Rodriguez</TableCell>
          <TableCell align="center" className="font-bold">
            Financialo
          </TableCell>
          <TableCell align="center" className="font-bold">
            2010304050
          </TableCell>
          <TableCell align="center" className="font-bold">
            Emusa Perú SAC
          </TableCell>
          <TableCell align="center">USD 200,000</TableCell>
          <TableCell align="center">
            <TypeOperationBox />
          </TableCell>
          <TableCell align="center">
            <button>
              <EyeIcon/>
            </button>
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  );
};
