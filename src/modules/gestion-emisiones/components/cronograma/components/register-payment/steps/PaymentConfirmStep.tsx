"use client";

import React from "react";
import { Box, Typography, Button, CircularProgress } from "@mui/material";
import { WarningIcon } from "@global/icons";
import {
  AccountIdentity,
  AccountOption,
} from "modules/gestion-emisiones/components/patrimonios/components/shared/AccountSelect";

interface PaymentConfirmStepProps {
  currenciesDiffer: boolean | "" | undefined;
  paymentType: string;
  symbolMoneda: string;
  symbolComision: string;
  currentSymbol: string;
  montoNum: number;
  montoObligNum: number;
  montoComNum: number;
  cuenta?: AccountOption;
  cuentaComision?: AccountOption;
  isSubmitting: boolean;
  onBack: () => void;
  onConfirm: () => void;
}

export const PaymentConfirmStep = ({
  currenciesDiffer,
  paymentType,
  symbolMoneda,
  symbolComision,
  currentSymbol,
  montoNum,
  montoObligNum,
  montoComNum,
  cuenta,
  cuentaComision,
  isSubmitting,
  onBack,
  onConfirm,
}: PaymentConfirmStepProps) => (
  <Box sx={{ p: { xs: "28px 24px", sm: "36px" }, textAlign: "center" }}>
    <Box sx={{ mb: "24px", display: "flex", justifyContent: "center" }}>
      <Box
        sx={{
          width: "64px",
          height: "64px",
          borderRadius: "50%",
          backgroundColor: "#FEF9C3",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <WarningIcon sx={{ fontSize: "32px", color: "#EAB308" }} />
      </Box>
    </Box>

    <Typography
      sx={{ color: "#101828", fontWeight: 700, fontSize: "24px", mb: "8px" }}
    >
      Pagar
    </Typography>

    <Typography sx={{ color: "#667085", fontSize: "16px", mb: "24px" }}>
      ¿Está seguro de registrar el pago por{" "}
      <strong>
        {currenciesDiffer && paymentType === "obligacion"
          ? `${symbolMoneda} ${montoObligNum.toFixed(2)} + ${symbolComision} ${montoComNum.toFixed(2)}`
          : `${currentSymbol} ${montoNum.toFixed(2)}`}
      </strong>
      ?
    </Typography>

    <Box
      sx={{
        backgroundColor: "#F8FAFC",
        border: "1px solid #EAECF0",
        borderRadius: "10px",
        p: "16px",
        mb: "32px",
        textAlign: "left",
      }}
    >
      <Typography
        sx={{ color: "#667085", fontSize: "12px", fontWeight: 600, mb: "8px" }}
      >
        {cuentaComision ? "CUENTA PARA LA CUOTA" : "CUENTA PARA EL CARGO"}
      </Typography>
      {cuenta ? <AccountIdentity option={cuenta} showCurrency /> : null}

      {cuentaComision ? (
        <Box
          sx={{
            mt: "14px",
            pt: "14px",
            borderTop: "1px solid #EAECF0",
          }}
        >
          <Typography
            sx={{
              color: "#667085",
              fontSize: "12px",
              fontWeight: 600,
              mb: "8px",
            }}
          >
            CUENTA PARA LA COMISIÓN ADMINISTRATIVA
          </Typography>
          <AccountIdentity option={cuentaComision} showCurrency />
        </Box>
      ) : null}
    </Box>

    <Box sx={{ display: "flex", gap: "16px" }}>
      <Button
        fullWidth
        variant="outlined"
        disabled={isSubmitting}
        onClick={onBack}
        sx={{
          borderRadius: "12px",
          height: "48px",
          textTransform: "none",
          fontSize: "16px",
          fontWeight: 600,
          color: "#1164E7",
          borderColor: "#1164E7",
          "&:hover": { borderColor: "#0D54C4", backgroundColor: "#F2F8FF" },
        }}
      >
        Cancelar
      </Button>
      <Button
        fullWidth
        variant="contained"
        disabled={isSubmitting}
        onClick={onConfirm}
        sx={{
          backgroundColor: "#1164E7",
          borderRadius: "12px",
          height: "48px",
          textTransform: "none",
          fontSize: "16px",
          fontWeight: 600,
          "&:hover": { backgroundColor: "#0D54C4" },
        }}
      >
        {isSubmitting ? (
          <CircularProgress size={22} sx={{ color: "#fff" }} />
        ) : (
          "Confirmar"
        )}
      </Button>
    </Box>
  </Box>
);
