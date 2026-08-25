"use client";
import { Box, CircularProgress, Typography } from "@mui/material";

export const RegistrationLoadingView = () => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "400px",
        gap: 2,
      }}
    >
      <CircularProgress />
      <Typography sx={{ color: "#667085", fontSize: "14px" }}>
        Cargando datos de la emisión...
      </Typography>
    </Box>
  );
};
