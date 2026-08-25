import { SvgIcon, SvgIconProps } from "@mui/material";

export const ExtornoMoneyIcon = (props: SvgIconProps) => (
  <SvgIcon viewBox="0 0 24 24" {...props}>
    {/* Flecha superior */}
    <path d="
      M12 3
      C7.58 3 4 6.58 4 11
      H2
      L5 14
      L8 11
      H6
      C6 7.69 8.69 5 12 5
      C14.76 5 17.07 6.64 17.74 9
      H19.82
      C19.09 5.61 15.82 3 12 3
      Z
    " />

    {/* Flecha inferior */}
    <path d="
      M12 21
      C16.42 21 20 17.42 20 13
      H22
      L19 10
      L16 13
      H18
      C18 16.31 15.31 19 12 19
      C9.24 19 6.93 17.36 6.26 15
      H4.18
      C4.91 18.39 8.18 21 12 21
      Z
    " />

    {/* Símbolo $ simplificado */}
    <text 
      x="12" 
      y="16" 
      textAnchor="middle" 
      fontSize="10" 
      fontWeight="bold"
      fontFamily="Arial, sans-serif"
    >
      $
    </text>
  </SvgIcon>
);