"use client";

import React, { useEffect, useState } from "react";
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
  MenuItem,
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { XMarkIcon } from "@heroicons/react/24/outline";
import {
  getSegempVariables,
  type SegempVariable,
} from "modules/corporate-website/services/segemp-variables.service";
import { PRODUCT_COMPANY_SEGEMP_CODEMP } from "modules/corporate-website/modules/products/constants";

const schema = yup.object().shape({
  code: yup.string().required("El código de sección es obligatorio"),
  name: yup.string().required("El nombre de sección es obligatorio"),
  description: yup.string().optional(),
  fondoId: yup.string().optional(),
});

interface CreateSectionModalValues {
  code: string;
  name: string;
  description?: string;
  fondoId?: string;
}

interface CreateSectionModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: CreateSectionModalValues) => void;
  title: string;
  loading?: boolean;
  companySlug?: string;
}

const LABEL_CLASS = "text-sm font-medium text-slate-700 mb-1.5 ml-1";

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

export const CreateSectionModal = ({
  open,
  onClose,
  onSubmit,
  title,
  loading = false,
  companySlug,
}: CreateSectionModalProps) => {
  const [fondoOptions, setFondoOptions] = useState<SegempVariable[]>([]);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<CreateSectionModalValues>({
    resolver: yupResolver(schema) as any,
    mode: "onChange",
    defaultValues: {
      code: "",
      name: "",
      description: "",
      fondoId: "",
    },
  });

  useEffect(() => {
    if (!companySlug) return;
    const codemp = PRODUCT_COMPANY_SEGEMP_CODEMP[companySlug];
    if (!codemp) return;

    getSegempVariables(codemp, 1)
      .then(setFondoOptions)
      .catch(() => setFondoOptions([]));
  }, [companySlug]);

  const handleInternalSubmit = (data: CreateSectionModalValues) => {
    onSubmit(data);
    reset();
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const showFondoSelect = fondoOptions.length > 0;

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
          {title}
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
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 3, px: 4, pt: 1, pb: 4 }}>
          <Box>
            <Typography className={LABEL_CLASS}>Código de sección</Typography>
            <Controller
              name="code"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  placeholder="Digite"
                  error={!!errors.code}
                  helperText={errors.code?.message}
                  sx={TEXT_FIELD_SX}
                  InputProps={{ sx: { height: "48px" } }}
                />
              )}
            />
          </Box>

          <Box>
            <Typography className={LABEL_CLASS}>Nombre de sección</Typography>
            <Controller
              name="name"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  placeholder="Digite"
                  error={!!errors.name}
                  helperText={errors.name?.message}
                  sx={TEXT_FIELD_SX}
                  InputProps={{ sx: { height: "48px" } }}
                />
              )}
            />
          </Box>

          {showFondoSelect && (
            <Box>
              <Typography className={LABEL_CLASS}>Fondo (Opcional)</Typography>
              <Controller
                name="fondoId"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    fullWidth
                    placeholder="Seleccione"
                    error={!!errors.fondoId}
                    helperText={errors.fondoId?.message}
                    sx={TEXT_FIELD_SX}
                    InputProps={{ sx: { height: "48px" } }}
                    SelectProps={{ displayEmpty: true }}
                  >
                    <MenuItem value="">
                      <em style={{ color: "#94A3B8" }}>Sin fondo</em>
                    </MenuItem>
                    {fondoOptions.map((opt) => (
                      <MenuItem key={opt.codigoTabla} value={opt.codigoTabla}>
                        {opt.descripcionLarga}
                      </MenuItem>
                    ))}
                  </TextField>
                )}
              />
            </Box>
          )}

          <Box>
            <Typography className={LABEL_CLASS}>Descripción (Opcional)</Typography>
            <Controller
              name="description"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  multiline
                  rows={4}
                  placeholder="Digite aqui..."
                  error={!!errors.description}
                  helperText={errors.description?.message}
                  sx={TEXT_FIELD_SX}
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
            {loading ? "Creando..." : "Crear"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};
