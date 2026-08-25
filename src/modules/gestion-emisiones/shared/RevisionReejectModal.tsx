"use client";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  Box,
  Typography,
  Button,
  IconButton,
  TextField,
} from "@mui/material";
import { WarningIcon } from "modules/global/icons";
import { CloseIcon } from "@global/icons/CloseIcon";

interface Props {
  open: boolean;
  onClose: () => void;
  onConfirm: (motivo: string) => void;
}

const MOTIVO_MAX = 500;

export const RevisionRejectModal = ({ open, onClose, onConfirm }: Props) => {
  const [motivo, setMotivo] = useState("");

  const handleConfirm = () => {
    const trimmed = motivo.trim();
    if (trimmed && trimmed.length <= MOTIVO_MAX) {
      onConfirm(trimmed);
      setMotivo("");
    }
  };

  const handleClose = () => {
    setMotivo("");
    onClose();
  };

  const trimmedLength = motivo.trim().length;
  const superaLimite = trimmedLength > MOTIVO_MAX;
  const isButtonDisabled = trimmedLength === 0 || superaLimite;

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      PaperProps={{
        sx: {
          borderRadius: "16px",
          p: "24px",
          minWidth: "400px",
          boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.1)",
        },
      }}
    >
      <Box sx={{ display: "flex", justifyContent: "flex-end", mb: "8px" }}>
        <IconButton onClick={handleClose} sx={{ p: 0, color: "#14205B" }}>
          <CloseIcon />
        </IconButton>
      </Box>
      <DialogContent
        sx={{ p: 0, display: "flex", flexDirection: "column", alignItems: "center" }}
      >
        <Box sx={{ mb: "24px", display: "flex", justifyContent: "center" }}>
          <WarningIcon
            fill="#EA5455"
            style={{ fontSize: "64px", width: "64px", height: "64px" }}
          />
        </Box>
        <Typography
          sx={{ color: "#14205B", fontWeight: 700, fontSize: "24px", mb: "16px" }}
        >
          Rechazar
        </Typography>
        <Typography
          sx={{ color: "#667085", fontSize: "16px", mb: "24px", textAlign: "center" }}
        >
          ¿Está seguro que desea rechazar el registro?
        </Typography>

        <Box sx={{ width: "100%", mb: "8px" }}>
          <Typography
            sx={{
              color: "#344054",
              fontSize: "14px",
              fontWeight: 500,
              mb: "8px",
              textAlign: "left",
              width: "100%",
            }}
          >
            Motivo
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={3}
            placeholder="Digite motivo"
            value={motivo}
            onChange={(e) => setMotivo(e.target.value.slice(0, MOTIVO_MAX))}
            inputProps={{ maxLength: MOTIVO_MAX }}
            error={superaLimite}
            helperText={
              superaLimite
                ? `Motivo no puede superar ${MOTIVO_MAX} caracteres`
                : undefined
            }
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "8px",
                borderColor: "#D0D5DD",
                color: "#101828",
                fontSize: "14px",
                "&.Mui-focused fieldset": {
                  borderColor: "#1164E7",
                },
              },
            }}
          />
        </Box>

        <Typography
          sx={{
            width: "100%",
            textAlign: "right",
            color: superaLimite ? "#EA5455" : "#98A2B3",
            fontSize: "12px",
            mb: "32px",
          }}
        >
          {motivo.length} / {MOTIVO_MAX} caracteres
        </Typography>

        <Box sx={{ display: "flex", gap: "16px", width: "100%" }}>
          <Button
            variant="outlined"
            onClick={handleClose}
            sx={{
              flex: 1,
              borderRadius: "8px",
              height: "48px",
              fontWeight: 600,
              borderColor: "#1164E7",
              color: "#1164E7",
              textTransform: "none",
              "&:hover": { borderColor: "#0D54C4", backgroundColor: "#F0F5FF" },
            }}
          >
            Cancelar
          </Button>
          <Button
            variant="contained"
            onClick={handleConfirm}
            disabled={isButtonDisabled}
            sx={{
              flex: 1,
              borderRadius: "8px",
              height: "48px",
              fontWeight: 600,
              backgroundColor: isButtonDisabled ? "#98A2B3" : "#1164E7",
              color: "white",
              textTransform: "none",
              "&:hover": {
                backgroundColor: isButtonDisabled ? "#98A2B3" : "#0D54C4",
              },
              "&.Mui-disabled": {
                backgroundColor: "#A2B4D0",
                color: "#FFFFFF",
              },
            }}
          >
            Rechazar
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
};