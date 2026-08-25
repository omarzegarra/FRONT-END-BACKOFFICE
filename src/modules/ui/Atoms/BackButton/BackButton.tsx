import { Typography } from "@mui/material";
import { ArrowBackIcon } from "modules/global/icons/ArrowBackIcon";

interface BackButtonProps {
  onClick?: () => void;
}

export const BackButton = ({ onClick }: BackButtonProps) => {
  return (
    <Typography
      sx={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        color: "blue.400",
        fontWeight: "500",
        fontSize: "16px",
        position: "absolute",
        left: "-180px",
        cursor: "pointer",
        top: "0px",
      }}
      onClick={onClick}
    >
      <ArrowBackIcon />
      Anterior
    </Typography>
  );
};
