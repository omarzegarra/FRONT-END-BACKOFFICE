import { ComponentsVariants } from "@mui/material";

export const Text: ComponentsVariants["MuiTypography"] = [
  {
    props: { variant: "primaryLabel" },
    style: {
      position: "absolute",
      top: "4px",
      left: "15px",
      color: "#56629C",
      zIndex: "10",
      fontWeight: "normal",
      fontSize: "12px",
    }
  },
  {
    props: { variant: "secondaryLabel" },
    style: {
      color: "#14205B",
      paddingBottom: "7px !important",
      display: "block",
      fontWeight: "400",
      fontSize: "12px",
    }
  }
]
