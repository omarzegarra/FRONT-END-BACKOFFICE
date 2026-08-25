import { cn } from "@global/utils/mergeClasses";
import { TableBody } from "@mui/material";
import { Virtualizer } from "@tanstack/react-virtual";

interface ICustomTableBodyProps {
  className?: string;
  children: React.ReactNode;
  virtualizer?: Virtualizer<HTMLDivElement, HTMLTableRowElement>;
}

export const CustomTableBody = ({
  children,
  className,
  virtualizer,
}: ICustomTableBodyProps) => {
  return (
    <TableBody
      className={cn("bg-white", className)}
      style={{
        height: virtualizer ? `${virtualizer.getTotalSize()}px` : "auto",
        position: "relative",
      }}
    >
      {children}
    </TableBody>
  );
};
