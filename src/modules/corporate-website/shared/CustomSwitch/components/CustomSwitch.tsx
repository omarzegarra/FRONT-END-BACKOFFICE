import { Switch } from "@mui/material";
import { CustomSwitchProps } from "../interfaces/CustomSwitchProps";

export const CustomSwitch = (props: CustomSwitchProps) => {
  return (
    <Switch
      {...props}
      sx={{
        width: 42,
        height: 22,
        padding: 0,
        display: "flex",
        "& .MuiSwitch-switchBase": {
          padding: 0,
          margin: "2px",
          transitionDuration: "300ms",
          "&.Mui-checked": {
            transform: "translateX(20px)",
            color: "#fff",
            "& + .MuiSwitch-track": {
              backgroundColor: "#f4f7fe",
              opacity: 1,
              border: "1.5px solid #2563EB",
            },
            "& .MuiSwitch-thumb": {
              backgroundColor: "#2563EB",
            },
          },
        },
        "& .MuiSwitch-thumb": {
          boxSizing: "border-box",
          width: 18,
          height: 18,
          backgroundColor: "#cbd5e1",
        },
        "& .MuiSwitch-track": {
          borderRadius: 22 / 2,
          backgroundColor: "#f1f5f9",
          opacity: 1,
          border: "1.5px solid #e2e8f0",
          transition: "background-color 500ms",
        },
        ...props.sx,
      }}
    />
  );
};
