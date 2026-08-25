import { LockIcon } from "@global/icons";
import { Tooltip } from "@mui/material";

interface StatusCellProps {
  value: "CERRADO" | "ABIERTO";
}

export const StatusCell = ({ value }: StatusCellProps) => {
  const isClosed = value === "CERRADO";

  return (
    <Tooltip title={value} arrow placement="top">
      <span className="flex justify-center">
        {isClosed ? (
          <LockIcon className="text-red-500 cursor-pointer" />
        ) : (
            null
        )}
      </span>
    </Tooltip>
  );
};