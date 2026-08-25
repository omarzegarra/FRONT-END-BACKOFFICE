import { cn } from "@global/utils/mergeClasses";
import { Table, TableContainer } from "@mui/material";
import { MutableRefObject } from "react";

interface ICustomTableContainerProps<T> {
  data: T[];
  parentRef?: MutableRefObject<HTMLDivElement>;
  children: React.ReactNode;
  classNameTable?: string;
  styleTable?: React.CSSProperties;
}

export const CustomTableContainer = <T,>({
  data,
  parentRef,
  children,
  classNameTable,
  styleTable,
}: ICustomTableContainerProps<T>) => {
  return (
    <TableContainer
      sx={{
        paddingBottom: "20px",
        overflow: "auto",
        position: "relative",
        height: data.length > 10 ? "800px" : "auto",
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
      ref={parentRef}
    >
      <Table
        // stickyHeader
        style={styleTable}
        className={cn(
          "table-fixed w-full border border-[#E7E8EB]",
          classNameTable
        )}
      >
        {children}
      </Table>
    </TableContainer>
  );
};
