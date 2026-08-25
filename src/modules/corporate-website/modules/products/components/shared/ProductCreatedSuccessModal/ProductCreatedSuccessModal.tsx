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

interface ProductCreatedSuccessModalProps {
  open: boolean;
  onClose: () => void;
  onAddDocuments: () => void;
  hideDocumentsPrompt?: boolean;
  productName?: string;
  isEdit?: boolean;
}

export function ProductCreatedSuccessModal({
  open,
  onClose,
  onAddDocuments,
  hideDocumentsPrompt = false,
  productName = "",
  isEdit = false,
}: ProductCreatedSuccessModalProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: 440,
          maxWidth: "95vw",
          borderRadius: "24px",
          boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
          overflow: "visible",
        },
      }}
    >
      <IconButton
        aria-label="cerrar"
        onClick={onClose}
        sx={{
          position: "absolute",
          right: 16,
          top: 16,
          color: "#0F172A",
          zIndex: 1,
        }}
      >
        <XMarkIcon style={{ width: 24, height: 24, strokeWidth: 2 }} />
      </IconButton>

      <DialogContent
        sx={{
          pt: 6,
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
            width: 80,
            height: 80,
            borderRadius: "50%",
            backgroundColor: "#10B981",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mb: 4,
            boxShadow: "0 8px 16px rgba(16, 185, 129, 0.2)",
          }}
        >
          <CheckIcon style={{ width: 44, height: 44, color: "#fff" }} />
        </Box>

        <Typography
          sx={{
            fontWeight: 800,
            fontSize: "22px",
            color: "#1e293b",
            mb: 2,
            lineHeight: 1.2,
          }}
        >
          {isEdit
            ? "Cambios guardados con éxito"
            : hideDocumentsPrompt
            ? "Producto agregado con éxito"
            : "Producto creado con éxito"}
        </Typography>

        {hideDocumentsPrompt ? (
          <Typography
            sx={{
              fontSize: "15px",
              color: "#334155",
              mb: 4,
              lineHeight: 1.6,
              maxWidth: "85%",
            }}
          >
            {isEdit
              ? `El producto "${productName}" fue actualizado correctamente.`
              : `El producto "${productName}" fue agregado correctamente.`}
          </Typography>
        ) : (
          <Typography
            sx={{
              fontSize: "15px",
              color: "#64748B",
              mb: 4,
              lineHeight: 1.6,
              maxWidth: "85%",
            }}
          >
            Si deseas puedes agregar los documentos para este producto
          </Typography>
        )}

        <Button
          fullWidth
          variant="contained"
          onClick={hideDocumentsPrompt ? onClose : onAddDocuments}
          sx={{
            textTransform: "none",
            fontWeight: 700,
            fontSize: "16px",
            borderRadius: "12px",
            backgroundColor: "#2563EB",
            color: "#fff",
            py: 1.8,
            boxShadow: "0 4px 12px rgba(37, 99, 235, 0.2)",
            "&:hover": {
              backgroundColor: "#1d4ed8",
              boxShadow: "0 6px 16px rgba(37, 99, 235, 0.3)",
            },
          }}
        >
          {hideDocumentsPrompt ? "Entendido" : "Agregar documentos"}
        </Button>
      </DialogContent>
    </Dialog>
  );
}
