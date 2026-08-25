import { TableRow } from "@mui/material";
import { useTableOperations } from "./useTableOperations";
import { ICustodyLetter } from "modules/values/interfaces/response/custody-letter.interface";
import { RowOperation } from "../RowOperation/RowOperation";
import { AdvancedFiltersOperations } from "../AdvancedFiltersOperations/AdvancedFiltersOperations";
import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { TABLE_COLUMNS_OPERATIONS } from "../../const/table-columns";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";

interface Props {
  dataTableCustody: ICustodyLetter[];
}

export const TableOperations = ({ dataTableCustody }: Props) => {
  const { openModalFilter, toggleSelectAllRows, selectRow } =
    useTableOperations();

  const { parentRef, virtualizer } = useVirtualizedRows({
    items: dataTableCustody,
    estimateSize: 109,
  });

  return (
    <>
      {openModalFilter.open && (
        <AdvancedFiltersOperations
          open={openModalFilter.open}
          onClose={openModalFilter.closeModal}
        />
      )}
      <div className="p-4 lg:p-0 mt-5">
        <CustomTableContainer data={dataTableCustody} parentRef={parentRef}>
          <CustomTableHead>
            <TableRow style={{ display: 'flex', width: '100%' }}>
              {TABLE_COLUMNS_OPERATIONS.map((col) => (
                <CustomTableCell
                  key={col.key}
                  align="center"
                  sx={{
                    flex: `0 1 ${col.width}`,
                    minWidth: 0,
                    fontSize: '0.75rem',
                  }}
                >
                  {col.content
                    ? col.content({
                        data: dataTableCustody,
                        toggleSelectAllRows,
                        checkedValue:
                          dataTableCustody.length > 0 &&
                          selectRow.length === dataTableCustody.length,
                        openModal: openModalFilter.openModal,
                      })
                    : col.label}
                </CustomTableCell>
              ))}
            </TableRow>
          </CustomTableHead>
          <CustomTableBody virtualizer={virtualizer}>
            {virtualizer.getVirtualItems().map((virtualRow) => {
              const row = dataTableCustody[virtualRow.index];
              return (
                <RowOperation
                  key={`${virtualRow.index}-${row.letterCode}`}
                  data={row}
                  rowVirtualizer={virtualizer}
                  virtualRow={virtualRow}
                />
              );
            })}
          </CustomTableBody>
        </CustomTableContainer>
      </div>
    </>
  );
};
