"use client";

import { Box, Typography, Button } from "@mui/material";
import { CustomModal } from "modules/ui/CustomModal/CustomModal";
import { CircleCheckIcon } from "@global/icons/CircleCheckIcon";

interface SuccessRegistrationModalProps {
  open: boolean;
  onClose: () => void;
  patrimonioName: string;
  investorCount: number;
  nemonico?: string;
  mode?: "create" | "edit";
}

export const SuccessRegistrationModal = ({
  open,
  onClose,
  patrimonioName,
  investorCount,
  nemonico,
  mode = "create",
}: SuccessRegistrationModalProps) => {
  const isEdit = mode === "edit";
  const title = isEdit
    ? "Emisión actualizada correctamente"
    : "Emisión registrada correctamente";
  const inversionistasLabel =
    investorCount === 1 ? "inversionista" : "inversionistas";
  const description = isEdit
    ? `La emisión ha sido actualizada exitosamente para el patrimonio "${patrimonioName}" con ${investorCount} ${inversionistasLabel}.`
    : `La emisión ha sido registrada exitosamente para el patrimonio "${patrimonioName}" con ${investorCount} ${inversionistasLabel}.`;
  const buttonLabel = "Entendido";

  return (
    <CustomModal open={open} onClose={onClose} width="480px">
      <Box
        sx={{
          p: "40px",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mb: "20px",
          }}
        >
          <CircleCheckIcon
            sx={{
              fontSize: "64px",
            }}
          />
        </Box>

        <Typography
          sx={{
            color: "#101828",
            fontWeight: 600,
            fontSize: "18px",
            mb: "8px",
          }}
        >
          {title}
        </Typography>

        <Typography
          sx={{
            color: "#667085",
            fontSize: "14px",
            mb: nemonico ? "12px" : "32px",
            lineHeight: "22px",
            maxWidth: "400px",
          }}
        >
          {description}
        </Typography>

        {nemonico && (
          <Box
            sx={{
              backgroundColor: "#F2F4F7",
              borderRadius: "8px",
              px: "16px",
              py: "10px",
              mb: "32px",
              maxWidth: "400px",
              width: "100%",
            }}
          >
            <Typography
              sx={{
                color: "#667085",
                fontSize: "12px",
                mb: "2px",
              }}
            >
              Nemónico de la emisión
            </Typography>
            <Typography
              sx={{
                color: "#101828",
                fontSize: "14px",
                fontWeight: 600,
                fontFamily: "monospace",
                wordBreak: "break-all",
              }}
            >
              {nemonico}
            </Typography>
          </Box>
        )}

        <Button
          fullWidth
          variant="contained"
          onClick={onClose}
          sx={{
            borderRadius: "8px",
            textTransform: "none",
            fontSize: "16px",
            fontWeight: 600,
            height: "44px",
            backgroundColor: "#1164E7",
            boxShadow: "none",
            "&:hover": {
              backgroundColor: "#0D54C4",
              boxShadow: "none",
            },
          }}
        >
          {buttonLabel}
        </Button>
      </Box>
    </CustomModal>
  );
};
