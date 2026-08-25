import { ComponentsVariants } from "@mui/material";

export const Input: ComponentsVariants["MuiInput"] = [
  {
    props: { customVariant: "primary" },
    style: {
      paddingTop: "16px",
      paddingLeft: "15px",
      paddingRight: "15px",
      paddingBottom: "4px",
      border: "1px solid #939393",
      borderRadius: "10px",
      backgroundColor: "white",
      fontSize: "14px",
      color: "#14205B",
      ":after": {
        display: "none"
      },
      ":before": {
        display: "none"
      }
    }
  }
];
