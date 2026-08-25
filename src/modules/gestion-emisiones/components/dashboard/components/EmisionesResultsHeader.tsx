"use client";

import { Box, Typography, Button } from "@mui/material";
import { PlusIcon } from "modules/global/icons/PlusIcon";

interface EmisionesResultsHeaderProps {
  onRegisterClick: () => void;
}

export const EmisionesResultsHeader = ({
  onRegisterClick,
}: EmisionesResultsHeaderProps) => {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        mb: "20px",
      }}
    >
      <Typography
        sx={{
          color: "#14205B",
          fontWeight: 700,
          fontSize: "20px",
        }}
      >
        Emisiones registradas
      </Typography>
      <Button
        variant="contained"
        onClick={onRegisterClick}
        startIcon={<PlusIcon sx={{ fontSize: "20px !important" }} />}
        sx={{
          backgroundColor: "#1164E7",
          borderRadius: "10px",
          textTransform: "none",
          fontSize: "16px",
          fontWeight: 600,
          px: "24px",
          height: "48px",
          "&:hover": {
            backgroundColor: "#0D54C4",
          },
        }}
      >
        Registrar emisión
      </Button>
    </Box>
  );
};
