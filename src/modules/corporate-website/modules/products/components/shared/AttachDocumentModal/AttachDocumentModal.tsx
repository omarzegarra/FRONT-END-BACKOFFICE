"use client";

import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Box,
  Typography,
  TextField,
  Button,
} from "@mui/material";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { useForm, Controller } from "react-hook-form";
import { useEffect } from "react";
import { PdfFileArea } from "modules/corporate-website/shared/PdfFileArea/components/PdfFileArea";
import { useFileUpload } from "modules/corporate-website/shared/hooks/useFileUpload";

interface AttachDocumentModalProps {
  open: boolean;
  onClose: () => void;
  documentName: string;
  initialValues?: { file?: File | string | null; link?: string };
  onSave: (
    data: { name: string; file?: File | string | null; link?: string },
    close?: boolean,
  ) => void;
}

interface ModalFormValues {
  name: string;
  file: File | string | null;
  link: string;
}

const LABEL_CLASS = "text-sm font-medium text-slate-700 mb-1 ml-1";
const TEXT_FIELD_SX = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    backgroundColor: "white",
    height: "56px",
    "& fieldset": { borderRadius: "12px", borderColor: "#E2E8F0" },
  },
};

export function AttachDocumentModal({
  open,
  onClose,
  documentName,
  initialValues,
  onSave,
}: AttachDocumentModalProps) {
  const { control, handleSubmit, reset, getValues } = useForm<ModalFormValues>({
    defaultValues: {
      name: "",
      file: null,
      link: "",
    },
  });

  useEffect(() => {
    if (open) {
      reset({
        name: documentName,
        file: initialValues?.file || null,
        link: initialValues?.link || "",
      });
    }
  }, [open, initialValues, documentName, reset]);

  const handleClose = () => {
    onClose();
  };

  const { onUpload, onDelete, isUploading } = useFileUpload({
    prefix: "products/documents",
  });

  const handleDeleteFile = async (fileUrlOrName: string) => {
    await onDelete(fileUrlOrName);
    onSave({ 
      name: getValues("name"),
      file: null, 
      link: getValues("link") 
    }, false);
  };

  const handleUploadFile = async (file: File) => {
    const url = await onUpload(file);
    if (!url) return null;
    onSave({ 
      name: getValues("name"),
      file: url, 
      link: getValues("link") 
    }, false);
    return url;
  };

  const handleSave = handleSubmit(async (data) => {
    let finalFile = data.file;

    if (data.file instanceof File) {
      const url = await onUpload(data.file);
      if (!url) return;
      finalFile = url;
    }

    onSave({ 
      name: data.name,
      file: finalFile, 
      link: data.link 
    }, true);
  });

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      PaperProps={{
        sx: {
          width: 500,
          maxWidth: "95vw",
          borderRadius: "24px",
          boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
        },
      }}
    >
      <DialogTitle
        sx={{
          fontWeight: 800,
          fontSize: "24px",
          color: "#14205B",
          pt: 4,
          px: 4,
          pb: 1,
        }}
      >
        Adjuntar documento y/o enlace
      </DialogTitle>

      <IconButton
        aria-label="cerrar"
        onClick={handleClose}
        sx={{
          position: "absolute",
          right: 20,
          top: 20,
          width: 40,
          height: 40,
          borderRadius: "50%",
          backgroundColor: "#fff",
          border: "1px solid #E2E8F0",
          color: "#1e293b",
          "&:hover": {
            backgroundColor: "#f8fafc",
          },
        }}
      >
        <XMarkIcon style={{ width: 22, height: 22, strokeWidth: 2.5 }} />
      </IconButton>

      <DialogContent sx={{ px: 4, pb: 4, pt: 2 }}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <Box>
            <Typography className={LABEL_CLASS}>Nombre de documento</Typography>
            <Controller
              name="name"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  placeholder="Nombre de documento"
                  sx={TEXT_FIELD_SX}
                />
              )}
            />
          </Box>

          <Box>
            <PdfFileArea
              label="Archivo"
              name="file"
              control={control}
              onUpload={handleUploadFile}
              onDelete={handleDeleteFile}
            />
          </Box>

          <Box>
            <Typography className={LABEL_CLASS}>Enlace</Typography>
            <Controller
              name="link"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  placeholder="Digite enlace"
                  sx={TEXT_FIELD_SX}
                />
              )}
            />
          </Box>

          <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
            <Button
              fullWidth
              variant="outlined"
              onClick={handleClose}
              sx={{
                textTransform: "none",
                fontWeight: 700,
                fontSize: "16px",
                borderRadius: "12px",
                color: "#2563EB",
                borderColor: "#2563EB",
                py: 1.5,
                "&:hover": {
                  borderColor: "#1d4ed8",
                  backgroundColor: "rgba(37, 99, 235, 0.04)",
                },
              }}
            >
              Cancelar
            </Button>
            <Button
              fullWidth
              variant="contained"
              onClick={handleSave}
              disabled={isUploading}
              sx={{
                textTransform: "none",
                fontWeight: 700,
                fontSize: "16px",
                borderRadius: "12px",
                backgroundColor: "#2563EB",
                color: "#fff",
                py: 1.5,
                boxShadow: "none",
                "&.Mui-disabled": {
                  backgroundColor: "#94A3B8",
                  color: "#fff",
                },
                "&:hover": {
                  backgroundColor: "#1D4ED8",
                  boxShadow: "none",
                },
              }}
            >
              {isUploading ? "Guardando..." : "Guardar"}
            </Button>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
