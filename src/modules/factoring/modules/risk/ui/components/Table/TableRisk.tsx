import { Table, TableContainer } from "@mui/material";
import { TableRiskColumns } from "./TableRiskColumns";
import { TableRiskRow } from "./TableRiskRow/TableRiskRow";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";

export const TableRisk = () => {
  return (
    <>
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
          <TableRiskColumns />
          <TableRiskRow />
        </Table>
      </TableContainer>
      <div className="mt-[25px] mb-3 flex justify-between">
        <TotalElementSelect
          totalElement={10}
          setUrlParams={() => {}}
          size={10}
        />
        <PaginationTable
          totalPages={10}
          setUrlParams={() => {}}
          pageParams={1}
        />
      </div>
    </>
  );
};
