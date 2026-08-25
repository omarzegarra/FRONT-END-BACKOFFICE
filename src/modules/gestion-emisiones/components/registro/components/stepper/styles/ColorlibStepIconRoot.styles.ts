import { styled } from "@mui/material";

export const ColorlibStepIconRoot = styled("div")<{
  active?: boolean;
  completed?: boolean;
}>(({ theme, active, completed }) => ({
  backgroundColor: completed || active ? "#FFFFFF" : "#FFFFFF",
  zIndex: 1,
  color: completed || active ? "#1164E7" : "#667085",
  width: 32,
  height: 32,
  display: "flex",
  borderRadius: "50%",
  justifyContent: "center",
  alignItems: "center",
  border: `2px solid ${completed || active ? "#1164E7" : "#D0D5DD"}`,
  fontWeight: 600,
  fontSize: "14px",
}));
