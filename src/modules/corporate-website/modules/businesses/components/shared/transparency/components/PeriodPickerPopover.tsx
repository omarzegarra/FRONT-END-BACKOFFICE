"use client";

import { useEffect, useState } from "react";
import { Box, Typography, Button, IconButton, Popover } from "@mui/material";
import { ChevronUpIcon, ChevronDownIcon } from "@heroicons/react/24/outline";

const MONTHS_ES = [
  "Ene", "Feb", "Mar", "Abr", "May", "Jun",
  "Jul", "Ago", "Set", "Oct", "Nov", "Dic",
];

const MONTHS_ES_FULL = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Setiembre", "Octubre", "Noviembre", "Diciembre",
];

interface PeriodPickerPopoverProps {
  open: boolean;
  anchorEl: HTMLElement | null;
  month: number | null;
  year: number | null;
  onClose: () => void;
  onApply: (month: number, year: number) => void;
}

export const PeriodPickerPopover = ({
  open,
  anchorEl,
  month,
  year,
  onClose,
  onApply,
}: PeriodPickerPopoverProps) => {
  const [pendingMonth, setPendingMonth] = useState(month ?? new Date().getMonth());
  const [pendingYear, setPendingYear] = useState(year ?? new Date().getFullYear());
  const [showYearStepper, setShowYearStepper] = useState(false);

  useEffect(() => {
    if (!open) return;
    setPendingMonth(month ?? new Date().getMonth());
    setPendingYear(year ?? new Date().getFullYear());
    setShowYearStepper(false);
  }, [open, month, year]);

  return (
    <Popover
      open={open}
      anchorEl={anchorEl}
      onClose={onClose}
      anchorOrigin={{ vertical: "top", horizontal: "left" }}
      transformOrigin={{ vertical: "top", horizontal: "left" }}
      slotProps={{ paper: { sx: { transform: "translateY(calc(-100% - 8px))" } } }}
    >
      <Box
        sx={{
          width: 300,
          borderRadius: "20px",
          p: 3,
          backgroundColor: "#fff",
        }}
      >
        <Box
          onClick={() => setShowYearStepper((v) => !v)}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.5,
            cursor: "pointer",
            mb: 3,
            width: "fit-content",
          }}
        >
          <Typography sx={{ fontSize: "1.0625rem", color: "#1e293b" }}>
            {MONTHS_ES_FULL[pendingMonth]} {pendingYear}
          </Typography>
          {showYearStepper ? (
            <ChevronDownIcon className="w-4 h-4 text-slate-500" />
          ) : (
            <ChevronUpIcon className="w-4 h-4 text-slate-500" />
          )}
        </Box>

        {showYearStepper && (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 3,
              mb: 3,
            }}
          >
            <IconButton size="small" onClick={() => setPendingYear((y) => y - 1)}>
              <ChevronDownIcon className="w-4 h-4 rotate-90 text-slate-600" />
            </IconButton>
            <Typography sx={{ fontSize: "1rem", fontWeight: 600, color: "#1e293b" }}>
              {pendingYear}
            </Typography>
            <IconButton size="small" onClick={() => setPendingYear((y) => y + 1)}>
              <ChevronUpIcon className="w-4 h-4 rotate-90 text-slate-600" />
            </IconButton>
          </Box>
        )}

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            rowGap: 2,
            columnGap: 1,
            mb: 3,
          }}
        >
          {MONTHS_ES.map((label, index) => {
            const isSelected = index === pendingMonth;
            return (
              <Box
                key={label}
                onClick={() => setPendingMonth(index)}
                sx={{
                  textAlign: "center",
                  py: 1.25,
                  borderRadius: "10px",
                  cursor: "pointer",
                  fontSize: "0.9375rem",
                  color: isSelected ? "#fff" : "#475569",
                  backgroundColor: isSelected ? "#2563EB" : "transparent",
                  "&:hover": {
                    backgroundColor: isSelected ? "#2563EB" : "rgba(37, 99, 235, 0.06)",
                  },
                }}
              >
                {label}
              </Box>
            );
          })}
        </Box>

        <Box sx={{ display: "flex", gap: 2 }}>
          <Button
            variant="outlined"
            fullWidth
            onClick={onClose}
            sx={{
              textTransform: "none",
              fontWeight: 600,
              borderRadius: "10px",
              borderColor: "#2563EB",
              color: "#2563EB",
              py: 1.25,
            }}
          >
            Cancelar
          </Button>
          <Button
            variant="contained"
            fullWidth
            onClick={() => onApply(pendingMonth, pendingYear)}
            sx={{
              textTransform: "none",
              fontWeight: 600,
              borderRadius: "10px",
              backgroundColor: "#2563EB",
              py: 1.25,
              "&:hover": { backgroundColor: "#1d4ed8" },
            }}
          >
            Aplicar
          </Button>
        </Box>
      </Box>
    </Popover>
  );
};
