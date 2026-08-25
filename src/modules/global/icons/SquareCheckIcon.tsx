import { SvgIconProps } from "@mui/material";

export const SquareCheckIcon = (props: SvgIconProps) => {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="1" y="0.5" width="19" height="19" rx="5.5" fill="white" />
      <rect x="1" y="0.5" width="19" height="19" rx="5.5" stroke={props.fill || "#777EA0"} />
    </svg>
  );
};
