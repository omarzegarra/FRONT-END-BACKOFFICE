"use client";

import { Box, Typography, Button } from "@mui/material";
import { DocumentUploadEmptyIcon } from "@global/icons";

interface EmptyProductsStateProps {
  onBulkUpload: () => void;
  onCreateProduct: () => void;
}

export const EmptyProductsState = ({
  onBulkUpload,
  onCreateProduct,
}: EmptyProductsStateProps) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        py: 12,
        px: 2,
        backgroundColor: "white",
        borderRadius: "16px",
        border: "1px solid #E2E8F0",
        textAlign: "center",
      }}
    >
      <Box
        sx={{
          width: 80,
          height: 80,
          borderRadius: "50%",
          backgroundColor: "#EFF6FF",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mb: 4,
          color: "#2563EB",
        }}
      >
        <DocumentUploadEmptyIcon sx={{ fontSize: 48 }} />
      </Box>

      <Typography
        variant="h5"
        sx={{
          fontWeight: 700,
          color: "#1E293B",
          mb: 2,
          fontSize: "1.5rem",
        }}
      >
        No tienes productos agregados
      </Typography>

      <Typography
        sx={{
          color: "#64748B",
          mb: 5,
          maxWidth: "400px",
          fontSize: "1rem",
        }}
      >
        Puedes agregar de forma individual o realizar una carga masiva.
      </Typography>

      <Box sx={{ display: "flex", gap: 2 }}>
        <Button
          variant="outlined"
          onClick={onBulkUpload}
          sx={{
            height: "48px",
            borderRadius: "12px",
            px: 4,
            textTransform: "none",
            fontWeight: 600,
            color: "#2563EB",
            borderColor: "#2563EB",
            "&:hover": { borderColor: "#1D4ED8", backgroundColor: "rgba(37, 99, 235, 0.04)" },
            minWidth: "160px",
          }}
        >
          Carga masiva de Productos
        </Button>
        <Button
          variant="contained"
          onClick={onCreateProduct}
          sx={{
            height: "48px",
            borderRadius: "12px",
            px: 4,
            textTransform: "none",
            fontWeight: 600,
            backgroundColor: "#2563EB",
            "&:hover": { backgroundColor: "#1D4ED8" },
            boxShadow: "none",
            minWidth: "160px",
          }}
        >
          Crear producto
        </Button>
      </Box>
    </Box>
  );
};
