"use client";
import {
  Skeleton,
  TableRow,
} from "@mui/material";
import { CustomCheckbox } from "@ui/Atoms/CustomCheckbox/CustomCheckbox";
import { useTableValuesMassive } from "./useTableValuesMassive";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { RowValueMassive } from "modules/values/modules/massiveApproval/components/RowValueMassive/RowValueMassive";
import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { TABLE_COLUMNS_MASSIVE } from "../../const/table-columns-massive";

interface TableValuesMassiveProps {
  companyCode: string;
  letterCode: string;
}

export const TableValuesMassive = ({
  companyCode,
  letterCode,
}: TableValuesMassiveProps) => {
  const {
    dataValues,
    isFetchingValues,
    toggleSelectAllRows,
    size,
    page,
    totalElement,
    totalPages,
    onSetUrlParams,
    selectRow,
    resetSelectRow,
  } = useTableValuesMassive(companyCode, letterCode);

  const { parentRef, virtualizer } = useVirtualizedRows({
    items: dataValues,
    estimateSize: 109,
  });

  return (
    <>
      <div className="py-4 lg:p-0 mt-5">
        {isFetchingValues ? (
          <Skeleton
            variant="rectangular"
            className="w-full h-[200px] lg:h-[500px]"
          />
        ) : (
          <CustomTableContainer parentRef={parentRef} data={dataValues}>
            <CustomTableHead>
              <TableRow>
                {TABLE_COLUMNS_MASSIVE.map((col) => (
                  <CustomTableCell key={col.id} align="center" sx={{ width: col.width }}>
                    {col.id === "checkbox" ? (
                      <CustomCheckbox
                        onChange={() => toggleSelectAllRows(dataValues.filter((d) => !['2', '3'].includes(d.codeStateValue ?? '')))}
                        checked={
                          dataValues.length > 0 &&
                          selectRow.length === dataValues.filter((d) => !['2', '3'].includes(d.codeStateValue ?? '')).length
                        }
                      />
                    ) : (
                      col.label
                    )}
                  </CustomTableCell>
                ))}
              </TableRow>
            </CustomTableHead>
            {dataValues.length !== 0 && (
              <CustomTableBody virtualizer={virtualizer}>
                {virtualizer.getVirtualItems().map((virtualRow, index) => {
                  const row = dataValues[virtualRow.index];

                  return (
                    <RowValueMassive
                      key={row.valueCode}
                      data={row}
                      virtualRow={virtualRow}
                      virtualizer={virtualizer}
                    />
                  );
                })}
              </CustomTableBody>
            )}
          </CustomTableContainer>

        )}
      </div>
      <div className="mt-[25px] mb-3 flex justify-between">
        {isFetchingValues ? (
          <Skeleton variant="rectangular" width={200} height={48} />
        ) : (
          <TotalElementSelect
            totalElement={totalElement}
            setUrlParams={onSetUrlParams}
            size={size}
            clearRowSelect={resetSelectRow}
            lastOpntion={totalElement}
          />
        )}
        {isFetchingValues ? (
          <Skeleton variant="rectangular" width={200} height={48} />
        ) : (
          <PaginationTable
            totalPages={totalPages}
            setUrlParams={onSetUrlParams}
            pageParams={page}
            clearRowSelect={resetSelectRow}
          />
        )}
      </div>
    </>
  );
};
