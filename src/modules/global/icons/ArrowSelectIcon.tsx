import { SvgIcon, SvgIconProps } from "@mui/material";

export const ArrowSelectIcon = (props: SvgIconProps) => {
  return (
    <SvgIcon
      {...props}
      focusable="false"
      aria-hidden="true"
      viewBox="0 0 24 24"
    >
      <path d="M7 10l5 5 5-5z"></path>
    </SvgIcon>
  );
};
