"use client";

import { Box, Typography, Button } from "@mui/material";
import { DocumentUploadEmptyIcon, DownloadArrowIcon } from "@global/icons";
import { ACCEPTED_FORMATS, ACCEPTED_FORMATS_DOCUMENTS } from "../constants";

interface BulkUploadDropzoneProps {
  isDragging: boolean;
  onFileSelect: () => void;
  onDrop: (e: React.DragEvent) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDragLeave: () => void;
  onDownloadTemplate: () => void;
  variant?: "products" | "documents";
}

export function BulkUploadDropzone({
  isDragging,
  onFileSelect,
  onDrop,
  onDragOver,
  onDragLeave,
  onDownloadTemplate,
  variant = "products",
}: BulkUploadDropzoneProps) {
  return (
    <Box
      onClick={onFileSelect}
      onDrop={onDrop}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      sx={{
        border: "1.5px dashed",
        borderColor: isDragging ? "#2563EB" : "#94a3b8",
        borderRadius: "20px",
        py: variant === "documents" ? 6 : 3,
        px: variant === "documents" ? 4 : 3,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        cursor: "pointer",
        backgroundColor: "#fff",
        transition: "all 0.2s ease",
        "&:hover": {
          borderColor: "#2563EB",
          backgroundColor: "#F8FAFC",
        },
      }}
    >
      <DocumentUploadEmptyIcon
        sx={{ fontSize: 48, color: "#14205B", opacity: 0.8 }}
      />
      <Typography
        sx={{
          fontSize: "1.25rem",
          fontWeight: 700,
          color: "#14205B",
          textAlign: "center",
          maxWidth: "320px",
          lineHeight: 1.2,
        }}
      >
        Arrastra archivos aquí o haz clic para seleccionar
      </Typography>
      <Typography
        sx={{
          fontSize: "0.875rem",
          color: "#94A3B8",
          textAlign: "center",
        }}
      >
        Formatos aceptados:{" "}
        {variant === "documents" ? ACCEPTED_FORMATS_DOCUMENTS : ACCEPTED_FORMATS}
      </Typography>
      <Button
        variant="outlined"
        onClick={(e) => {
          e.stopPropagation();
          onDownloadTemplate();
        }}
        startIcon={<DownloadArrowIcon sx={{ fontSize: "1rem !important" }} />}
        sx={{
          mt: 1,
          textTransform: "none",
          fontWeight: 600,
          fontSize: "0.875rem",
          color: "#2563EB",
          borderColor: "#2563EB",
          borderRadius: "8px",
          px: 4,
          py: 0.75,
          backgroundColor: "#fff",
          "&:hover": {
            borderColor: "#1D4ED8",
            backgroundColor: "rgba(37, 99, 235, 0.04)",
          },
        }}
      >
        Descargar plantilla
      </Button>
    </Box>
  );
}
