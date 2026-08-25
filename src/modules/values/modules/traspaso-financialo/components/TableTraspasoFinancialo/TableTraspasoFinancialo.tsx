import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { Skeleton, TableRow } from "@mui/material";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { TABLE_COLUMNS_TRASPASO_FINANCIALO } from "../../const/table-columns";
import { RowTraspasoFinancialo } from "../RowTraspasoFinancialo/RowTraspasoFinancialo";
import { useRowSelection } from "@global/providers/RowSelectionProvider";
import { IFacturaTraspaso } from "modules/values/interfaces/response/factura-traspaso.interface";

interface Props {
  dataTableCustody: IFacturaTraspaso[];
}

export const TableTraspasoFinancialo = ({ dataTableCustody }: Props) => {
  const { toggleSelectAllRows, selectRow } = useRowSelection();

  const { parentRef, virtualizer } = useVirtualizedRows({
    items: dataTableCustody,
    estimateSize: 76, // Adjust as necessary
  });

  return (
    <div className="py-4 lg:p-0 mt-5">
      <CustomTableContainer parentRef={parentRef} data={dataTableCustody}>
        <CustomTableHead>
          <TableRow>
            {TABLE_COLUMNS_TRASPASO_FINANCIALO.map((col) => (
              <CustomTableCell
                key={col.key}
                align="center"
                sx={{
                  width: col.width,
                  flex: `0 1 ${col.width}`,
                }}
              >
                {col.key === "filter" && col.content ? (
                  col.content({
                    data: dataTableCustody,
                    toggleSelectAllRows: toggleSelectAllRows as any,
                    checkedValue:
                      dataTableCustody.length > 0 &&
                      selectRow.length === dataTableCustody.length,
                  })
                ) : (
                  col.label
                )}
              </CustomTableCell>
            ))}
          </TableRow>
        </CustomTableHead>
        {dataTableCustody.length !== 0 && (
          <CustomTableBody virtualizer={virtualizer}>
            {virtualizer.getVirtualItems().map((virtualRow) => {
              const data = dataTableCustody[virtualRow.index];
              return (
                <RowTraspasoFinancialo
                  key={virtualRow.key}
                  data={data}
                  virtualRow={virtualRow}
                  rowVirtualizer={virtualizer}
                />
              );
            })}
          </CustomTableBody>
        )}
      </CustomTableContainer>

      {dataTableCustody.length === 0 && (
        <div className="h-[200px] w-full flex items-center justify-center font-bold">
          No hay datos
        </div>
      )}
    </div>
  );
};
