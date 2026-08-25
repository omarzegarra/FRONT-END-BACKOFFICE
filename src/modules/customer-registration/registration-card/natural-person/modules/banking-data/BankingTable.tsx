import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { BANK_ACCOUNT_COLUMNS } from "../../const";
import { EyeIcon, TrashIcon } from "@global/icons";
import { BankDataSchema } from "./schema/bank-data-schema";
import { formatBankTextToView } from "./adapter/format-banking-data.adapter";

interface BankingTableProps {
  onDeleteBankData: (index: BankDataSchema) => void;
  data: BankDataSchema[];
}

export const BankingTable = ({ data, onDeleteBankData }: BankingTableProps) => {
  return (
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
          borderRadius: "10px",
          border: "2px solid transparent",
          backgroundClip: "content-box",
        },
      }}
    >
      <Table
        sx={{
          minWidth: "max-content",
        }}
        size="small"
      >
        <TableHead
          sx={{
            backgroundColor: "skyblue.600",
          }}
        >
          <TableRow className="bg-skyblue-150">
            {BANK_ACCOUNT_COLUMNS.map((column) => (
              <TableCell align="center" width={column.width} key={column.field}>
                {column.headerName}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((row, i) => (
            <TableRow key={i}>
              <TableCell align="center">
                {formatBankTextToView(row.financialEntity)}
              </TableCell>
              <TableCell align="center">
                {formatBankTextToView(row.money)}
              </TableCell>
              <TableCell align="center">
                {formatBankTextToView(row.typeAcount)}
              </TableCell>
              <TableCell align="center">{row.numberAccount}</TableCell>
              <TableCell align="center">{row.cci}</TableCell>
              <TableCell align="center">
                <div className="flex justify-center">
                  <button
                    className="bg-[#FDE6E6] flex items-center justify-center rounded-[10px] w-[40px] h-[40px]"
                    type="button"
                    onClick={() => onDeleteBankData(row)}
                  >
                    <TrashIcon className="text-red-100" />
                  </button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
