"use client";

import { useEffect, useState } from "react";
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
import { CalendarPeriodIcon } from "@global/icons";
import { PdfFileArea } from "modules/corporate-website/shared/PdfFileArea";
import { useFileUpload } from "modules/corporate-website/shared/hooks";
import { PeriodPickerPopover } from "./PeriodPickerPopover";
import type { ApiTransparencyPeriodicFile } from "../../../../types/transparency-api.types";

const MONTHS_ES_FULL = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Setiembre", "Octubre", "Noviembre", "Diciembre",
];

const TITLE_COLOR = "#1e3a5f";
const LABEL_COLOR = "#475569";
const INPUT_SX = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px",
    backgroundColor: "#fff",
    "& fieldset": { borderColor: "#cbd5e1", borderWidth: "1px" },
    "&:hover fieldset": { borderColor: "#94a3b8" },
    "&.Mui-focused fieldset": { borderColor: "#94a3b8", borderWidth: "1px" },
  },
};

interface AddPeriodicFileModalProps {
  open: boolean;
  companyId: number;
  editingItem: ApiTransparencyPeriodicFile | null;
  onClose: () => void;
  onSubmit: (data: {
    title: string;
    periodo: string;
    filePath: string;
  }) => Promise<boolean>;
}

export const AddPeriodicFileModal = ({
  open,
  companyId,
  editingItem,
  onClose,
  onSubmit,
}: AddPeriodicFileModalProps) => {
  const [title, setTitle] = useState("");
  const [periodoMonth, setPeriodoMonth] = useState<number | null>(null);
  const [periodoYear, setPeriodoYear] = useState<number | null>(null);
  const [filePath, setFilePath] = useState("");
  const [saving, setSaving] = useState(false);
  const [periodAnchorEl, setPeriodAnchorEl] = useState<HTMLElement | null>(null);

  const { onUpload, onDelete } = useFileUpload({
    prefix: `transparency-periodic-file-${companyId}`,
    successMessage: "Archivo subido correctamente al servidor",
    deleteSuccessMessage: "Archivo eliminado correctamente del servidor",
  });

  useEffect(() => {
    if (!open) return;
    setTitle(editingItem?.title ?? "");
    if (editingItem?.periodo) {
      const [year, month] = editingItem.periodo.split("-");
      setPeriodoYear(Number(year));
      setPeriodoMonth(Number(month) - 1);
    } else {
      setPeriodoYear(null);
      setPeriodoMonth(null);
    }
    setFilePath(editingItem?.filePath ?? "");
    setPeriodAnchorEl(null);
  }, [open, editingItem]);

  const hasPeriodo = periodoMonth !== null && periodoYear !== null;
  const canSubmit = title.trim().length > 0 && hasPeriodo && !!filePath;

  const handleClose = () => {
    if (saving) return;
    onClose();
  };

  const handleSubmit = async () => {
    if (!canSubmit || periodoMonth === null || periodoYear === null) return;
    setSaving(true);
    try {
      await onSubmit({
        title: title.trim(),
        periodo: `${periodoYear}-${String(periodoMonth + 1).padStart(2, "0")}-01`,
        filePath,
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      PaperProps={{
        sx: {
          width: 500,
          borderRadius: "16px",
          boxShadow: "0 4px 24px rgba(0,0,0,0.12)",
          overflow: "visible",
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
        Agregar documento
      </DialogTitle>
      <IconButton
        aria-label="cerrar"
        onClick={handleClose}
        disabled={saving}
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
      <DialogContent
        sx={{ px: 3, pt: 2, pb: 0, overflow: "visible", display: "flex", flexDirection: "column", gap: 2.5 }}
      >
        <Box>
          <Typography sx={{ fontSize: "0.9375rem", color: LABEL_COLOR, mb: 1 }}>
            Nombre de documento
          </Typography>
          <TextField
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Digitar Nombre de documento"
            fullWidth
            variant="outlined"
            sx={INPUT_SX}
          />
        </Box>

        <Box>
          <Typography sx={{ fontSize: "0.9375rem", color: LABEL_COLOR, mb: 1 }}>
            Periodo
          </Typography>
          <TextField
            value={hasPeriodo ? `${MONTHS_ES_FULL[periodoMonth!]} ${periodoYear}` : ""}
            placeholder="Seleccione"
            fullWidth
            variant="outlined"
            InputProps={{
              readOnly: true,
              endAdornment: (
                <IconButton
                  size="small"
                  onClick={(e) => setPeriodAnchorEl(e.currentTarget)}
                >
                  <CalendarPeriodIcon sx={{ fontSize: 20 }} />
                </IconButton>
              ),
            }}
            onClick={(e) => setPeriodAnchorEl(e.currentTarget)}
            sx={{ ...INPUT_SX, cursor: "pointer" }}
          />
          <PeriodPickerPopover
            open={!!periodAnchorEl}
            anchorEl={periodAnchorEl}
            month={periodoMonth}
            year={periodoYear}
            onClose={() => setPeriodAnchorEl(null)}
            onApply={(month, year) => {
              setPeriodoMonth(month);
              setPeriodoYear(year);
              setPeriodAnchorEl(null);
            }}
          />
        </Box>

        <PdfFileArea
          label="Archivo"
          value={filePath}
          onChange={setFilePath}
          onUpload={onUpload}
          onDelete={onDelete}
        />
      </DialogContent>

      <Box sx={{ display: "flex", gap: 2, width: "100%", px: 3, pt: 3, pb: 3 }}>
        <Button
          variant="outlined"
          onClick={handleClose}
          disabled={saving}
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
          onClick={handleSubmit}
          disabled={!canSubmit || saving}
          sx={{
            flex: 1.15,
            textTransform: "none",
            fontWeight: 500,
            borderRadius: "8px",
            backgroundColor: canSubmit ? "#2563EB" : "#94a3b8",
            color: "#fff",
            py: 1.25,
            "&:hover": {
              backgroundColor: canSubmit ? "#1d4ed8" : "#94a3b8",
            },
            "&.Mui-disabled": { backgroundColor: "#94a3b8", color: "#fff" },
          }}
        >
          {saving ? "Guardando..." : editingItem ? "Guardar" : "Agregar"}
        </Button>
      </Box>
    </Dialog>
  );
};
