"use client";

import {
  Dialog,
  DialogContent,
  IconButton,
  Box,
  Typography,
  Button,
} from "@mui/material";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { CheckIcon } from "@heroicons/react/24/solid";
import type { BulkUploadSuccessModalProps } from "../interfaces";

export function BulkUploadSuccessModal({
  open,
  onClose,
  count,
  variant = "products",
}: BulkUploadSuccessModalProps) {
  const isDocuments = variant === "documents";

  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: 440,
          maxWidth: "95vw",
          borderRadius: "16px",
          boxShadow: "0 4px 24px rgba(0,0,0,0.12)",
          overflow: "hidden",
        },
      }}
    >
      <IconButton
        aria-label="cerrar"
        onClick={onClose}
        sx={{
          position: "absolute",
          right: 20,
          top: 20,
          width: 32,
          height: 32,
          borderRadius: "50%",
          backgroundColor: "#fff",
          border: "1px solid #14205B",
          color: "#14205B",
          zIndex: 1,
          "&:hover": {
            backgroundColor: "rgba(20, 32, 91, 0.06)",
          },
        }}
      >
        <XMarkIcon className="w-5 h-5" strokeWidth={2.5} />
      </IconButton>

      <DialogContent
        sx={{
          pt: 7,
          pb: 5,
          px: 5,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <Box
          sx={{
            width: 72,
            height: 72,
            borderRadius: "50%",
            backgroundColor: "#22c55e",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mb: 3,
          }}
        >
          <CheckIcon className="w-10 h-10 text-white" />
        </Box>

        <Typography
          sx={{
            fontWeight: 700,
            fontSize: "1.5rem",
            color: "#14205B",
            mb: 1.5,
          }}
        >
          Carga completada con éxito
        </Typography>

        <Typography
          sx={{
            fontSize: "1rem",
            color: "#64748B",
            mb: 4,
            lineHeight: 1.5,
            maxWidth: "320px",
          }}
        >
          {isDocuments
            ? `Se subieron ${count} ${count === 1 ? "documento" : "documentos"} con éxito.`
            : `Se registraron ${count} ${count === 1 ? "producto" : "productos"} con éxito.`}
        </Typography>

        <Button
          fullWidth
          variant="contained"
          onClick={onClose}
          sx={{
            textTransform: "none",
            fontWeight: 700,
            fontSize: "1rem",
            borderRadius: "8px",
            backgroundColor: "#2563EB",
            color: "#fff",
            py: 1.5,
            boxShadow: "none",
            "&:hover": {
              backgroundColor: "#1d4ed8",
              boxShadow: "none",
            },
          }}
        >
          Entendido
        </Button>
      </DialogContent>
    </Dialog>
  );
}
