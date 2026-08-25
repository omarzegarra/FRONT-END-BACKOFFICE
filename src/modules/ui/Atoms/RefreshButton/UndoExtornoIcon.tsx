import { SvgIcon, SvgIconProps } from "@mui/material";

export const UndoExtornoIcon = (props: SvgIconProps) => {
  return (
    <SvgIcon
      viewBox="0 0 24 24"
      {...props}
    >
      <path d="
        M7.5 7
        L3 11.5
        L7.5 16
        V13
        H14.5
        C17.54 13 20 15.46 20 18.5
        V20
        H18
        V18.5
        C18 16.57 16.43 15 14.5 15
        H7.5
        Z
      " />
    </SvgIcon>
  );
};
