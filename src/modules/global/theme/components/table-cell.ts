import { ComponentsVariants } from '@mui/material';

export const TableCell:ComponentsVariants["MuiTableCell"] = [
  {
    props: { variant: 'head' },
    style: {
      color: "#0A3D8D",
      fontWeight: "500",
      fontSize: "14px",
      padding: "15px 5px",
      textWrap: "wrap",
      lineHeight: "16.8px"
    },
  },
  {
    props: { variant: 'body' },
    style: {
      color: "#14205B",
      fontSize: "14px",
      fontWeight: "400",
      textWrap: "wrap",
      lineHeight: "16.8px"
    }
  }
];
