import { SvgIcon, SvgIconProps } from "@mui/material";

export const RefreshExtornoIcon = (props: SvgIconProps) => {
  return (
    <SvgIcon
      viewBox="0 0 24 24"
      {...props}
    >
      <path d="
        M12 4
        C7.58 4 4 7.58 4 12
        C4 16.42 7.58 20 12 20
        C14.39 20 16.53 18.95 18 17.29
        L16.59 15.88
        C15.49 17.12 13.83 18 12 18
        C8.69 18 6 15.31 6 12
        C6 8.69 8.69 6 12 6
        C13.66 6 15.14 6.69 16.22 7.78
        L14 10
        H20
        V4
        L17.64 6.36
        C16.18 4.9 14.18 4 12 4
        Z
      " />
    </SvgIcon>
  );
};