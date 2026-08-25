"use client";

import { Skeleton } from "@mui/material";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { useOperationCustody } from "modules/values/hooks/useOperationCustody";
import { FilterOperations } from "./components/FilterOperations/FilterOperations";
import { TableOperations } from "./components/TableOperations/TableOperations";
import { RowSelectionProvider, useRowSelection } from "@global/providers/RowSelectionProvider";

const OperationsContainer = () => {

  const { resetSelectRow } = useRowSelection();

  const {
    totalElement,
    size,
    page,
    totalPages,
    setUrlParams,
    isFetchingCustody,
    dataTableCustody,
  } = useOperationCustody();

  return (
    <>
      <FilterOperations
        dataLength={dataTableCustody.length}
        isPending={isFetchingCustody}
      />
      {isFetchingCustody ? (
        <Skeleton variant="rectangular" width="100%" height="400px" />
      ) : (
        <TableOperations dataTableCustody={dataTableCustody} />
      )}
      <div className="mt-[25px] mb-3 flex justify-between">
        {isFetchingCustody ? (
          <Skeleton variant="rectangular" width={200} height={48} />
        ) : (
          <TotalElementSelect
            totalElement={totalElement}
            setUrlParams={setUrlParams}
            size={size}
            clearRowSelect={resetSelectRow}
            lastOpntion={totalElement}
          />
        )}
        {isFetchingCustody ? (
          <Skeleton variant="rectangular" width={200} height={48} />
        ) : (
          <PaginationTable
            totalPages={totalPages}
            setUrlParams={setUrlParams}
            pageParams={page}
            clearRowSelect={resetSelectRow}
          />
        )}
      </div>
    </>
  );
};

export const Operations = () => {
  return (
    <RowSelectionProvider>
      <OperationsContainer />
    </RowSelectionProvider>
  );
};
