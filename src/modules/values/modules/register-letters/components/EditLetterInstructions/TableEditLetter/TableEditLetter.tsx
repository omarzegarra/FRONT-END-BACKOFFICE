import {
  TableRow,
} from "@mui/material";

import { RowEditLetter } from "../RowEditLetter/RowEditLetter";
import { IValuesCustodyLetter } from "modules/values/interfaces/response/custody-letter.interface";
import { TABLE_COLUMNS_EDIT_LETTER } from "modules/values/consts/colums.const";
import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";

interface Props {
  data: IValuesCustodyLetter[];
}

export const TableEditLetter = ({ data }: Props) => {
  const { parentRef, virtualizer } = useVirtualizedRows({
    items: data,
    estimateSize: 103,
  });

  return (
    <div className="p-4 lg:p-0 mt-5 w-full">
      <CustomTableContainer parentRef={parentRef} data={data}>
        <CustomTableHead>
          <TableRow style={{ display: 'flex', width: '100%' }}>
            {TABLE_COLUMNS_EDIT_LETTER.map((col) => (
              <CustomTableCell
                key={col.key}
                align="center"
                sx={{ flex: `0 1 ${col.width}`, minWidth: 0, fontSize: '0.75rem' }}
              >
                {col.label}
              </CustomTableCell>
            ))}
          </TableRow>
        </CustomTableHead>
        <CustomTableBody virtualizer={virtualizer}>
          {virtualizer.getVirtualItems().map((virtualRow, index) => {
            const row = data[virtualRow.index];
            return (
              <RowEditLetter
                key={index}
                data={row}
                virtualRow={virtualRow}
                virtualizer={virtualizer}
              />
            );
          })}
        </CustomTableBody>
      </CustomTableContainer>
    </div>
  );
};
