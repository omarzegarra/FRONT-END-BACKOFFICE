"use client";

import React, { useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  TextField,
  Button,
  IconButton,
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { XMarkIcon } from "@heroicons/react/24/outline";

const schema = yup.object().shape({
  name: yup.string().required("El nombre del documento es obligatorio"),
  code: yup.string().required("El código es obligatorio"),
});

interface AddDocumentModalValues {
  name: string;
  code: string;
}

interface AddDocumentModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: AddDocumentModalValues) => void;
  editData?: AddDocumentModalValues;
  loading?: boolean;
}

const TEXT_FIELD_SX = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "8px",
    backgroundColor: "white",
    "& fieldset": {
      borderRadius: "8px",
      borderColor: "#E2E8F0",
    },
    "&:hover fieldset": {
      borderColor: "#CBD5E1",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#2563EB",
    },
  },
};

export const AddDocumentModal = ({
  open,
  onClose,
  onSubmit,
  editData,
  loading = false,
}: AddDocumentModalProps) => {
  const isEditMode = !!editData;

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<AddDocumentModalValues>({
    resolver: yupResolver(schema) as any,
    mode: "onChange",
    defaultValues: {
      name: "",
      code: "",
    },
  });

  useEffect(() => {
    if (open && editData) {
      reset(editData);
    } else if (!open) {
      reset({ name: "", code: "" });
    }
  }, [open, editData, reset]);

  const handleInternalSubmit = (data: AddDocumentModalValues) => {
    onSubmit(data);
    reset();
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth={false}
      PaperProps={{
        sx: {
          width: 640,
          maxWidth: "95vw",
          borderRadius: "16px",
          padding: 0,
          overflow: "hidden",
        },
      }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          px: 4,
          py: 3,
        }}
      >
        <Typography component="span" variant="h6" sx={{ fontWeight: 700, color: "#14205B" }}>
          {isEditMode ? "Editar documento" : "Agregar documento"}
        </Typography>
        <IconButton
          onClick={handleClose}
          sx={{
            border: "1px solid #14205B",
            width: 32,
            height: 32,
            color: "#14205B",
            "&:hover": {
              backgroundColor: "rgba(20, 32, 91, 0.04)",
            },
          }}
        >
          <XMarkIcon style={{ width: 20, height: 20 }} />
        </IconButton>
      </DialogTitle>

      <form onSubmit={handleSubmit(handleInternalSubmit)}>
        <DialogContent
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 3,
            px: 4,
            pt: 1,
            pb: 4,
          }}
        >
          <Box>
            <Typography
              sx={{
                mb: 1,
                fontWeight: 600,
                color: "#475569",
                fontSize: "14px",
              }}
            >
              Nombre de documento
            </Typography>
            <Controller
              name="name"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  placeholder="Digite nombre de documento"
                  error={!!errors.name}
                  helperText={errors.name?.message}
                  sx={TEXT_FIELD_SX}
                  InputProps={{ sx: { height: "48px" } }}
                />
              )}
            />
          </Box>

          <Box>
            <Typography
              sx={{
                mb: 1,
                fontWeight: 600,
                color: "#475569",
                fontSize: "14px",
              }}
            >
              Código
            </Typography>
            <Controller
              name="code"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  placeholder="Ejm: DOC-001"
                  error={!!errors.code}
                  helperText={errors.code?.message}
                  sx={TEXT_FIELD_SX}
                  InputProps={{ sx: { height: "48px" } }}
                />
              )}
            />
          </Box>
        </DialogContent>

        <DialogActions sx={{ px: 4, pb: 4, gap: 2 }}>
          <Button
            onClick={handleClose}
            fullWidth
            sx={{
              height: 48,
              borderRadius: "8px",
              textTransform: "none",
              fontWeight: 600,
              color: "#2563EB",
              border: "1px solid #2563EB",
              "&:hover": {
                backgroundColor: "rgba(37, 99, 235, 0.04)",
                border: "1px solid #2563EB",
              },
            }}
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={!isValid || loading}
            sx={{
              height: 48,
              borderRadius: "8px",
              textTransform: "none",
              fontWeight: 600,
              backgroundColor: isValid ? "#2563EB" : "#94A3B8",
              boxShadow: "none",
              "&:hover": {
                backgroundColor: "#1d4ed8",
                boxShadow: "none",
              },
            }}
          >
            {loading ? (isEditMode ? "Guardando..." : "Agregando...") : (isEditMode ? "Guardar cambios" : "Agregar documento")}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};
