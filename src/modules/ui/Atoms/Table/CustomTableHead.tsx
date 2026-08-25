import { cn } from "@global/utils/mergeClasses";
import { TableHead } from "@mui/material";

interface ICustomTableHeadProps {
  className?: string;
  children: React.ReactNode;
}

export const CustomTableHead = ({ children, className }: ICustomTableHeadProps) => {
  return (
    <TableHead
      className={cn("bg-skyblue-800", className)}
    >
      {children}
    </TableHead>
  );
};
