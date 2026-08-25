"use client";

import React from "react";
import {
  Box,
  Typography,
  Button,
  Radio,
  RadioGroup,
  FormControl,
  FormControlLabel,
} from "@mui/material";
import { PaymentOption } from "../types/register-payment.types";

interface PaymentTypeStepProps {
  paymentType: PaymentOption;
  onChangeType: (type: PaymentOption) => void;
  onContinue: () => void;
  comAdminDisabled: boolean;
  tieneComisionAdministrativa: boolean;
  totalAmortDisabled: boolean;
  obligacionDisabled: boolean;
  symbolMoneda: string;
  symbolComision: string;
  currenciesDiffer: boolean | "" | undefined;
}

export const PaymentTypeStep = ({
  paymentType,
  onChangeType,
  onContinue,
  comAdminDisabled,
  tieneComisionAdministrativa,
  totalAmortDisabled,
  obligacionDisabled,
  symbolMoneda,
  symbolComision,
  currenciesDiffer,
}: PaymentTypeStepProps) => {
  const selectedOptionDisabled =
    (paymentType === "comAdmin" && comAdminDisabled) ||
    (paymentType === "totalAmort" && totalAmortDisabled) ||
    (paymentType === "obligacion" && obligacionDisabled);

  return (
    <Box sx={{ p: "32px" }}>
      <Typography
        sx={{ color: "#14205B", fontWeight: 700, fontSize: "20px", mb: "24px" }}
      >
        Que va a pagar
      </Typography>

      <FormControl sx={{ width: "100%", mb: "32px" }}>
        <RadioGroup
          value={paymentType}
          onChange={(e) => onChangeType(e.target.value as PaymentOption)}
        >
          <FormControlLabel
            value="comAdmin"
            disabled={comAdminDisabled}
            control={
              <Radio
                sx={{ color: "#1164E7", "&.Mui-checked": { color: "#1164E7" } }}
              />
            }
            label={
              <Typography
                sx={{
                  color: comAdminDisabled ? "#98A2B3" : "#344054",
                  fontSize: "16px",
                  fontWeight: 500,
                }}
              >
                Com Admin {currenciesDiffer && symbolComision}{" "}
                {!tieneComisionAdministrativa
                  ? "(No configurada)"
                  : comAdminDisabled && "(Pagado)"}
              </Typography>
            }
            sx={{ mb: "12px" }}
          />
          <FormControlLabel
            value="totalAmort"
            disabled={totalAmortDisabled}
            control={
              <Radio
                sx={{ color: "#1164E7", "&.Mui-checked": { color: "#1164E7" } }}
              />
            }
            label={
              <Typography
                sx={{
                  color: totalAmortDisabled ? "#98A2B3" : "#344054",
                  fontSize: "16px",
                  fontWeight: 500,
                }}
              >
                Total Cupón {currenciesDiffer && symbolMoneda}{" "}
                {totalAmortDisabled && "(Pagado)"}
              </Typography>
            }
            sx={{ mb: "12px" }}
          />
          <FormControlLabel
            value="obligacion"
            disabled={obligacionDisabled}
            control={
              <Radio
                sx={{ color: "#1164E7", "&.Mui-checked": { color: "#1164E7" } }}
              />
            }
            label={
              <Typography
                sx={{
                  color: obligacionDisabled ? "#98A2B3" : "#344054",
                  fontSize: "16px",
                  fontWeight: 500,
                }}
              >
                Obligación{" "}
                {currenciesDiffer ? `${symbolMoneda} + ${symbolComision}` : ""}{" "}
                {obligacionDisabled && "(Use el concepto pendiente)"}
              </Typography>
            }
          />
        </RadioGroup>
      </FormControl>

      <Button
        fullWidth
        variant="contained"
        disabled={selectedOptionDisabled}
        onClick={onContinue}
        sx={{
          backgroundColor: "#1164E7",
          borderRadius: "12px",
          height: "48px",
          textTransform: "none",
          fontSize: "16px",
          fontWeight: 600,
          "&.Mui-disabled": { backgroundColor: "#B2CCFF", color: "#FFFFFF" },
          "&:hover": { backgroundColor: "#0D54C4" },
        }}
      >
        Continuar
      </Button>
    </Box>
  );
};
