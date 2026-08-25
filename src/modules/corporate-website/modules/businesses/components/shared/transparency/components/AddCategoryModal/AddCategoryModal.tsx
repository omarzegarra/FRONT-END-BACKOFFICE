"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
  IconButton,
  Box,
  Typography,
} from "@mui/material";
import { XMarkIcon } from "@heroicons/react/24/outline";
import type { AddCategoryModalProps } from "./interfaces/AddCategoryModalProps";

const TITLE_COLOR = "#1e3a5f";
const LABEL_COLOR = "#475569";

export const AddCategoryModal = ({
  open,
  onClose,
  onConfirm,
}: AddCategoryModalProps) => {
  const [categoryName, setCategoryName] = useState("");

  useEffect(() => {
    if (open) setCategoryName("");
  }, [open]);

  const handleClose = () => {
    setCategoryName("");
    onClose();
  };

  const handleConfirm = () => {
    const trimmed = categoryName.trim();
    if (!trimmed) return;
    onConfirm(trimmed);
    setCategoryName("");
    onClose();
  };

  const canConfirm = categoryName.trim().length > 0;

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      PaperProps={{
        sx: {
          width: 500,
          borderRadius: "16px",
          boxShadow: "0 4px 24px rgba(0,0,0,0.12)",
          overflow: "hidden",
        },
      }}
    >
      <DialogTitle
        component="div"
        sx={{
          fontWeight: 700,
          fontSize: "1.125rem",
          color: TITLE_COLOR,
          pt: 3,
          pb: 0,
          px: 3,
          position: "relative",
        }}
      >
        Agregar categoría
      </DialogTitle>
      <IconButton
        aria-label="cerrar"
        onClick={handleClose}
        sx={{
          position: "absolute",
          right: 16,
          top: 16,
          width: 36,
          height: 36,
          backgroundColor: "#fff",
          border: "1px solid #1e3a5f",
          color: TITLE_COLOR,
          "&:hover": {
            backgroundColor: "rgba(30, 58, 95, 0.06)",
            borderColor: "#1e3a5f",
          },
        }}
      >
        <XMarkIcon className="w-5 h-5" strokeWidth={2.5} />
      </IconButton>
      <DialogContent sx={{ px: 3, pt: 2, pb: 0, "&.MuiDialogContent-root": { paddingBottom: 0 } }}>
        <Typography
          component="label"
          sx={{
            display: "block",
            fontSize: "0.875rem",
            fontWeight: 500,
            color: LABEL_COLOR,
            mb: 1,
          }}
        >
          Nombre de categoría
        </Typography>
        <TextField
          value={categoryName}
          onChange={(e) => setCategoryName(e.target.value)}
          placeholder="Digite nombre de categoría"
          fullWidth
          variant="outlined"
          size="small"
          autoFocus
          onKeyDown={(e) => {
            if (e.key === "Enter") handleConfirm();
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
              backgroundColor: "#fff",
              "& fieldset": {
                borderColor: "#cbd5e1",
                borderWidth: "1px",
              },
              "&:hover fieldset": {
                borderColor: "#94a3b8",
              },
              "&.Mui-focused fieldset": {
                borderColor: "#94a3b8",
                borderWidth: "1px",
              },
            },
          }}
        />
      </DialogContent>
      <Box
        sx={{
          display: "flex",
          gap: 2,
          width: "100%",
          px: 3,
          pt: 3,
          pb: 3,
        }}
      >
        <Button
          variant="outlined"
          onClick={handleClose}
          sx={{
            flex: 1,
            textTransform: "none",
            fontWeight: 500,
            borderRadius: "8px",
            borderColor: "#2563EB",
            color: "#2563EB",
            backgroundColor: "#fff",
            py: 1.25,
            "&:hover": {
              borderColor: "#1d4ed8",
              backgroundColor: "rgba(37, 99, 235, 0.04)",
            },
          }}
        >
          Cancelar
        </Button>
        <Button
          variant="contained"
          onClick={handleConfirm}
          disabled={!canConfirm}
          sx={{
            flex: 1.15,
            textTransform: "none",
            fontWeight: 500,
            borderRadius: "8px",
            backgroundColor: canConfirm ? "#2563EB" : "#94a3b8",
            color: "#fff",
            py: 1.25,
            "&:hover": {
              backgroundColor: canConfirm ? "#1d4ed8" : "#94a3b8",
            },
            "&.Mui-disabled": {
              backgroundColor: "#94a3b8",
              color: "#fff",
            },
          }}
        >
          Agregar
        </Button>
      </Box>
    </Dialog>
  );
};
