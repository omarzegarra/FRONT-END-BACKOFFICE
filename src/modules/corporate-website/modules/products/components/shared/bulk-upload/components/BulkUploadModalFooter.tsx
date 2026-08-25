"use client";

import { Box, Button } from "@mui/material";

interface BulkUploadModalFooterProps {
  canUpload: boolean;
  isUploading: boolean;
  onCancel: () => void;
  onUpload: () => void;
}

export function BulkUploadModalFooter({
  canUpload,
  isUploading,
  onCancel,
  onUpload,
}: BulkUploadModalFooterProps) {
  return (
    <Box
      sx={{
        display: "flex",
        gap: 2,
        px: 4,
        pb: 4,
        pt: 1,
      }}
    >
      <Button
        variant="outlined"
        onClick={onCancel}
        sx={{
          flex: 1,
          textTransform: "none",
          fontWeight: 700,
          borderRadius: "8px",
          borderColor: "#1164E7",
          color: "#1164E7",
          backgroundColor: "#fff",
          py: 1.5,
          fontSize: "1rem",
          "&:hover": {
            borderColor: "#0a4eb4",
            backgroundColor: "rgba(17, 100, 231, 0.04)",
            color: "#1164E7",
          },
        }}
      >
        Cancelar
      </Button>
      <Button
        variant="contained"
        onClick={onUpload}
        disabled={!canUpload || isUploading}
        sx={{
          flex: 1,
          textTransform: "none",
          fontWeight: 700,
          borderRadius: "8px",
          backgroundColor: canUpload && !isUploading ? "#1164E7" : "#cbd5e1",
          color: "#fff",
          border: "none",
          boxShadow: "none",
          py: 1.5,
          fontSize: "1rem",
          "&:hover": {
            backgroundColor: canUpload && !isUploading ? "#0a4eb4" : "#cbd5e1",
            boxShadow: "none",
          },
        }}
      >
        {isUploading ? "Cargando..." : "Cargar"}
      </Button>
    </Box>
  );
}
