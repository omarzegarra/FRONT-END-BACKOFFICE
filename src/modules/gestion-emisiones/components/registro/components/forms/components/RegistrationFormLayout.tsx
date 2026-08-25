"use client";

import { Box, Typography, Button } from "@mui/material";
import { Control } from "react-hook-form";

interface RegistrationFormLayoutProps {
  control: Control<any>;
  onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
  onCancel: () => void;
  isSubmitDisabled?: boolean;
  children: React.ReactNode;
}

export const RegistrationFormLayout = ({
  onSubmit,
  onCancel,
  isSubmitDisabled = false,
  children,
}: RegistrationFormLayoutProps) => {
  return (
    <Box component="form" onSubmit={onSubmit}>
      <Box
        sx={{
          backgroundColor: "#FFFFFF",
          borderRadius: "10px",
          p: "32px",
          boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.05)",
        }}
      >
        <Typography
          sx={{
            color: "#14205B",
            fontWeight: 700,
            fontSize: "18px",
            mb: "8px",
          }}
        >
          Datos de la emisión
        </Typography>
        <Typography
          sx={{
            color: "#667085",
            fontSize: "14px",
            mb: "32px",
          }}
        >
          Completa los datos para registrar una emisión
        </Typography>

        {children}

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: "16px",
            mt: "48px",
          }}
        >
          <Button
            variant="outlined"
            onClick={onCancel}
            sx={{
              borderRadius: "10px",
              textTransform: "none",
              fontSize: "16px",
              fontWeight: 600,
              px: "48px",
              height: "48px",
              color: "#1164E7",
              borderColor: "#1164E7",
              "&:hover": {
                borderColor: "#0D54C4",
                backgroundColor: "#F2F8FF",
              },
            }}
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={isSubmitDisabled}
            sx={{
              borderRadius: "10px",
              textTransform: "none",
              fontSize: "16px",
              fontWeight: 600,
              px: "48px",
              height: "48px",
              backgroundColor: "#1164E7",
              "&.Mui-disabled": {
                backgroundColor: "#B2CCFF",
                color: "#FFFFFF",
              },
              "&:hover": {
                backgroundColor: "#0D54C4",
              },
            }}
          >
            Continuar
          </Button>
        </Box>
      </Box>
    </Box>
  );
};
