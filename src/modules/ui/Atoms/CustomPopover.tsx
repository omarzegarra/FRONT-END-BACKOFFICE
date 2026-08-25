import { CancelCircleIcon, InfoCircleIcon } from "@global/icons";
import { cn } from "@global/utils/mergeClasses";
import { Popover, PopoverProps } from "@mui/material";
import { useState } from "react";

interface CustomPopoverProps {
  classNameButton?: string;
  anchorOrigin: PopoverProps["anchorOrigin"];
  transformOrigin: PopoverProps["transformOrigin"];
  children: React.ReactNode;
}

export const CustomPopover = ({
  classNameButton,
  anchorOrigin,
  children,
  transformOrigin,
}: CustomPopoverProps) => {
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);

  const handleClickPopover = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClosePopover = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <button
        onClick={handleClickPopover}
        className={cn(classNameButton)}
        type="button"
      >
        <InfoCircleIcon />
      </button>
      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        anchorOrigin={anchorOrigin}
        transformOrigin={transformOrigin}
      >
        <div className="p-3 border border-blue-200 bg-[#F1FAFF] relative max-w-[430px] rounded-lg text-blue-400">
          <button
            type="button"
            onClick={handleClosePopover}
            className="absolute top-2 right-2 z-10"
          >
            <CancelCircleIcon />
          </button>
          {children}
        </div>
      </Popover>
    </>
  );
};
