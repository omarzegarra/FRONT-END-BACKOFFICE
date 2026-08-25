import { SvgIcon, SvgIconProps } from "@mui/material";
import React from "react";

export const CheckOkIcon = (props: SvgIconProps) => {
  return (
    <SvgIcon
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10
           10-4.48 10-10S17.52 2 12 2zm-1.2 14.3l-4.1-4.1
           1.4-1.4 2.7 2.7 5.9-5.9 1.4 1.4-7.3 7.3z"
        fill="currentColor"
      />
    </SvgIcon>
  );
};
