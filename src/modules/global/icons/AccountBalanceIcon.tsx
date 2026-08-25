import { SvgIcon, SvgIconProps } from "@mui/material";

interface AccountBalanceIconProps extends SvgIconProps {
  size?: number;
  iconColor?: string;
}

export const AccountBalanceIcon = ({
  size = 24,
  iconColor = "#000000",
  ...props
}: AccountBalanceIconProps) => {
  return (
    <SvgIcon
      viewBox="0 0 24 24"
      style={{ width: size, height: size }}
      {...props}
    >
      <path
        d="M3 9h18M4 21h16M5 18V10m4 8v-8m6 8v-8m4 8v-8M2 7l10-4 10 4"
        fill="none"
        stroke={iconColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </SvgIcon>
  );
};
