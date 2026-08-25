import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { COLUMNS_TABLE_TRANSACTION } from "../../../const";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { TableRow } from "@mui/material";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { RowTransaction } from "./RowTransaction/RowTransaction";
import { ITransaction } from "../../../interface/transaction-interface";

interface ITableTransactionProps {
  data: ITransaction[]
}

export const TableTransaction = ({ data }:ITableTransactionProps) => {
  const { parentRef, virtualizer } = useVirtualizedRows({
    items: data,
    estimateSize: 55,
  });

  return (
    // <>
      <CustomTableContainer
        parentRef={parentRef}
        data={data}
      >
        <CustomTableHead>
          <TableRow>
            {COLUMNS_TABLE_TRANSACTION.map((col) => (
              <CustomTableCell align="center" width={col.with} key={col.id}>
                {col.label}
              </CustomTableCell>
            ))}
          </TableRow>
        </CustomTableHead>
        <CustomTableBody virtualizer={virtualizer}>
          {virtualizer.getVirtualItems().map((virtualRow) => {
            const item = data[virtualRow.index];
            return (
              <RowTransaction
                key={item.id}
                transaction={item}
                virtualRow={virtualRow}
                virtualizer={virtualizer}
              />
            );
          })}
        </CustomTableBody>
      </CustomTableContainer>
    // </>
  );
};
