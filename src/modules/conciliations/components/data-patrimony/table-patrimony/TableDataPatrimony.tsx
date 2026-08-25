import { Skeleton, Table, TableContainer } from "@mui/material";
import { TablePatrimonyColumns } from "./TablePatrimonyColumns";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { useTablePatrimony } from "modules/conciliations/hooks/useTablePatrimony";
import { TablePatrimonyRows } from "./TablePatrimonyRows";

export const TableDataPatrimony = () => {
  const {
    dataTablePatrimony,
    isFetchingPatrimony,
    setUrlParams,
    totalElements,
    totalPages,
    page,
    size,
    handleCollapse,
    expandedRow,
    resetSelectRow,
  } = useTablePatrimony();


  return (
    <>
      {isFetchingPatrimony ? (
        <Skeleton variant="rectangular" height={200} />
      ) : (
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
              borderRadius: "20px",
              border: "2px solid transparent",
              backgroundClip: "content-box",
            },
          }}
        >
            <Table sx={{ minWidth: "max-content" }}>
              <TablePatrimonyColumns dataTablePatrimony={dataTablePatrimony} />
              <TablePatrimonyRows
                expandedRow={expandedRow}
                handleCollapse={handleCollapse}
                dataTablePatrimony={dataTablePatrimony}
              />
            </Table>
        </TableContainer>
      )}

      <div className="mt-[25px] mb-3 flex justify-between">
        {isFetchingPatrimony ? (
          <Skeleton variant="rectangular" width="100%" height={48} />
        ) : (
          <>
            <TotalElementSelect
              totalElement={totalElements}
              setUrlParams={setUrlParams}
              size={size}
              clearRowSelect={resetSelectRow}
							lastOpntion={totalElements}
            />
            <PaginationTable
              totalPages={totalPages}
              setUrlParams={setUrlParams}
              pageParams={page}
              clearRowSelect={resetSelectRow}
            />
          </>
        )}
      </div>
    </>
  );
};
