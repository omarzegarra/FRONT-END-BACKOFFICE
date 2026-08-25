import React from "react";
import { Box, Typography, TextField, Stack, Button } from "@mui/material";
import {
  AccountSelect,
  AccountOption,
} from "modules/gestion-emisiones/components/patrimonios/components/shared/AccountSelect";
import { CuponPaymentComponentSwitch } from "modules/gestion-emisiones/shared/CuponPaymentComponentSwitch";
import { CuponSubtype } from "../hooks/useRegisterPayment";

interface PaymentAmountStepProps {
  // Tipo de pago
  paymentType: string;
  cuponSubtype?: CuponSubtype;
  setCuponSubtype?: (sub: CuponSubtype) => void;
  amortizacionDisabled?: boolean;
  interesDisabled?: boolean;
  isInputDisabled: boolean;
  currenciesDiffer: boolean | "" | undefined;
  esObligacionMixta: boolean;
  // Montos únicos
  monto: string;
  setMonto: (v: string) => void;
  montoNum: number;
  maxMonto: number;
  currentSymbol: string;
  // Montos desglose Total Cupón
  montoAmortizacionInput?: string;
  handleAmortChange?: (v: string) => void;
  montoInteresInput?: string;
  handleInteresChange?: (v: string) => void;
  montoTotalCuponInput?: string;
  handleTotalCuponChange?: (v: string) => void;
  maxAmort?: number;
  maxInteres?: number;
  maxTotalCupon?: number;
  montoAmortNum?: number;
  montoInteresNum?: number;
  montoTotalCuponNum?: number;
  // Montos obligación dividida
  montoObligacion: string;
  setMontoObligacion: (v: string) => void;
  montoObligNum: number;
  maxOblig: number;
  symbolMoneda: string;
  montoComisionInput: string;
  setMontoComisionInput: (v: string) => void;
  montoComNum: number;
  maxCom: number;
  symbolComision: string;
  // Cuentas cargo
  cuenta: string;
  setCuenta: (v: string) => void;
  cuentaComision: string;
  setCuentaComision: (v: string) => void;
  cuentas: AccountOption[];
  loadingCuentas: boolean;
  cuentasComision: AccountOption[];
  loadingCuentasComision: boolean;
  monedaCuentaPrincipal: "SOL" | "USD";
  monedaCuentaComision: "SOL" | "USD";
  // Acciones
  isPaymentReady: boolean;
  onPay: () => void;
}

const textFieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px",
    "& fieldset": { borderColor: "#D0D5DD" },
  },
  "& .MuiOutlinedInput-root.Mui-disabled": {
    backgroundColor: "#F2F4F7",
  },
  "& .Mui-disabled": {
    WebkitTextFillColor: "#344054",
    opacity: 1,
  },
};

const cuentaLabelSx = {
  color: "#344054",
  fontSize: "14px",
  fontWeight: 500,
  mb: "8px",
};

export const PaymentAmountStep = ({
  paymentType,
  cuponSubtype = "total",
  setCuponSubtype,
  amortizacionDisabled = false,
  interesDisabled = false,
  isInputDisabled,
  currenciesDiffer,
  esObligacionMixta,
  monto,
  setMonto,
  montoNum,
  maxMonto,
  currentSymbol,
  montoAmortizacionInput = "",
  handleAmortChange,
  montoInteresInput = "",
  handleInteresChange,
  montoTotalCuponInput = "",
  handleTotalCuponChange,
  maxAmort = 0,
  maxInteres = 0,
  maxTotalCupon = 0,
  montoAmortNum = 0,
  montoInteresNum = 0,
  montoTotalCuponNum = 0,
  montoObligacion,
  setMontoObligacion,
  montoObligNum,
  maxOblig,
  symbolMoneda,
  montoComisionInput,
  setMontoComisionInput,
  montoComNum,
  maxCom,
  symbolComision,
  cuenta,
  setCuenta,
  cuentaComision,
  setCuentaComision,
  cuentas,
  loadingCuentas,
  cuentasComision,
  loadingCuentasComision,
  monedaCuentaPrincipal,
  monedaCuentaComision,
  isPaymentReady,
  onPay,
}: PaymentAmountStepProps) => (
  <Box sx={{ p: { xs: "24px", sm: "32px" } }}>
    <Typography
      sx={{ color: "#14205B", fontWeight: 700, fontSize: "20px", mb: "24px" }}
    >
      Total a pagar
    </Typography>

    <Stack spacing={2.5} sx={{ mb: "28px" }}>
      {paymentType === "totalAmort" ? (
        <>
          {/* Sub-opciones de Cupón (Segmented Control / Pill Switcher) */}
          <Box>
            <Typography
              sx={{
                color: "#344054",
                fontSize: "14px",
                fontWeight: 600,
                mb: "10px",
              }}
            >
              ¿Qué desea pagar del cupón?
            </Typography>
            <CuponPaymentComponentSwitch
              ariaLabel="Componente del cupón a pagar"
              value={cuponSubtype}
              onChange={(subtype) => setCuponSubtype?.(subtype)}
              options={[
                { value: "total", label: "Total Cupón" },
                {
                  value: "amortizacion",
                  label: "Amortización",
                  disabled: amortizacionDisabled,
                },
                {
                  value: "interes",
                  label: "Interés",
                  disabled: interesDisabled,
                },
              ]}
            />
          </Box>

          {/* Mostrar únicamente el campo seleccionado */}
          {cuponSubtype === "amortizacion" && (
            <Box>
              <Typography
                sx={{
                  color: "#344054",
                  fontSize: "14px",
                  fontWeight: 500,
                  mb: "8px",
                }}
              >
                Monto Amortización
              </Typography>
              <TextField
                fullWidth
                type="number"
                placeholder="0.00"
                value={montoAmortizacionInput}
                onChange={(e) => handleAmortChange?.(e.target.value)}
                error={montoAmortNum <= 0 || montoAmortNum > maxAmort + 0.001}
                helperText={
                  montoAmortNum > maxAmort + 0.001
                    ? `El monto no puede superar los ${symbolMoneda} ${maxAmort.toFixed(2)} pendientes`
                    : montoAmortNum <= 0
                      ? "El monto debe ser mayor a 0.00"
                      : `Máximo Amortización: ${symbolMoneda} ${maxAmort.toFixed(2)}`
                }
                InputProps={{
                  startAdornment: (
                    <Typography
                      sx={{ color: "#667085", mr: "4px", fontSize: "14px" }}
                    >
                      {symbolMoneda}
                    </Typography>
                  ),
                }}
                sx={textFieldSx}
              />
            </Box>
          )}

          {cuponSubtype === "interes" && (
            <Box>
              <Typography
                sx={{
                  color: "#344054",
                  fontSize: "14px",
                  fontWeight: 500,
                  mb: "8px",
                }}
              >
                Monto Interés
              </Typography>
              <TextField
                fullWidth
                type="number"
                placeholder="0.00"
                value={montoInteresInput}
                onChange={(e) => handleInteresChange?.(e.target.value)}
                error={
                  montoInteresNum <= 0 || montoInteresNum > maxInteres + 0.001
                }
                helperText={
                  montoInteresNum > maxInteres + 0.001
                    ? `El monto no puede superar los ${symbolMoneda} ${maxInteres.toFixed(2)} pendientes`
                    : montoInteresNum <= 0
                      ? "El monto debe ser mayor a 0.00"
                      : `Máximo Interés: ${symbolMoneda} ${maxInteres.toFixed(2)}`
                }
                InputProps={{
                  startAdornment: (
                    <Typography
                      sx={{ color: "#667085", mr: "4px", fontSize: "14px" }}
                    >
                      {symbolMoneda}
                    </Typography>
                  ),
                }}
                sx={textFieldSx}
              />
            </Box>
          )}

          {cuponSubtype === "total" && (
            <Box>
              <Typography
                sx={{
                  color: "#344054",
                  fontSize: "14px",
                  fontWeight: 500,
                  mb: "8px",
                }}
              >
                Total Cupón (Amortización + Interés)
              </Typography>
              <TextField
                fullWidth
                type="number"
                placeholder="0.00"
                value={montoTotalCuponInput}
                onChange={(e) => handleTotalCuponChange?.(e.target.value)}
                error={
                  montoTotalCuponNum <= 0 ||
                  montoTotalCuponNum > maxTotalCupon + 0.001
                }
                helperText={
                  montoTotalCuponNum > maxTotalCupon + 0.001
                    ? `El monto no puede superar los ${symbolMoneda} ${maxTotalCupon.toFixed(2)} pendientes`
                    : montoTotalCuponNum <= 0
                      ? "El monto debe ser mayor a 0.00"
                      : `Máximo: ${symbolMoneda} ${maxTotalCupon.toFixed(2)}. El pago se aplica primero al interés pendiente y luego a la amortización.`
                }
                InputProps={{
                  startAdornment: (
                    <Typography
                      sx={{ color: "#667085", mr: "4px", fontSize: "14px" }}
                    >
                      {symbolMoneda}
                    </Typography>
                  ),
                }}
                sx={textFieldSx}
              />
            </Box>
          )}
        </>
      ) : currenciesDiffer && paymentType === "obligacion" ? (
        <>
          {/* Amortización + Interés */}
          <Box>
            <Typography
              sx={{
                color: "#344054",
                fontSize: "14px",
                fontWeight: 500,
                mb: "8px",
              }}
            >
              Monto Amortización + Interés
            </Typography>
            <TextField
              fullWidth
              type="number"
              value={montoObligacion}
              disabled={isInputDisabled}
              onChange={(e) => setMontoObligacion(e.target.value)}
              error={
                !isInputDisabled &&
                (montoObligNum <= 0 || montoObligNum > maxOblig + 0.001)
              }
              helperText={
                isInputDisabled
                  ? undefined
                  : montoObligNum > maxOblig + 0.001
                    ? `El monto no puede superar los ${symbolMoneda} ${maxOblig.toFixed(2)} pendientes`
                    : montoObligNum <= 0
                      ? "El monto debe ser mayor a 0.00"
                      : `Máximo a pagar: ${symbolMoneda} ${maxOblig.toFixed(2)}`
              }
              InputProps={{
                startAdornment: (
                  <Typography
                    sx={{ color: "#667085", mr: "4px", fontSize: "14px" }}
                  >
                    {symbolMoneda}
                  </Typography>
                ),
              }}
              sx={textFieldSx}
            />
          </Box>

          {/* Com. Admin + IGV */}
          <Box>
            <Typography
              sx={{
                color: "#344054",
                fontSize: "14px",
                fontWeight: 500,
                mb: "8px",
              }}
            >
              Monto Com. Admin + IGV
            </Typography>
            <TextField
              fullWidth
              type="number"
              value={montoComisionInput}
              disabled={isInputDisabled}
              onChange={(e) => setMontoComisionInput(e.target.value)}
              error={
                !isInputDisabled &&
                (montoComNum <= 0 || montoComNum > maxCom + 0.001)
              }
              helperText={
                isInputDisabled
                  ? undefined
                  : montoComNum > maxCom + 0.001
                    ? `El monto no puede superar los ${symbolComision} ${maxCom.toFixed(2)} pendientes`
                    : montoComNum <= 0
                      ? "El monto debe ser mayor a 0.00"
                      : `Máximo a pagar: ${symbolComision} ${maxCom.toFixed(2)}`
              }
              InputProps={{
                startAdornment: (
                  <Typography
                    sx={{ color: "#667085", mr: "4px", fontSize: "14px" }}
                  >
                    {symbolComision}
                  </Typography>
                ),
              }}
              sx={textFieldSx}
            />
          </Box>
        </>
      ) : (
        /* Monto único */
        <Box>
          <Typography
            sx={{
              color: "#344054",
              fontSize: "14px",
              fontWeight: 500,
              mb: "8px",
            }}
          >
            Monto
          </Typography>
          <TextField
            fullWidth
            type="number"
            placeholder="0.00"
            value={monto}
            disabled={isInputDisabled}
            onChange={(e) => setMonto(e.target.value)}
            error={
              !isInputDisabled && (montoNum <= 0 || montoNum > maxMonto + 0.001)
            }
            helperText={
              isInputDisabled
                ? undefined
                : montoNum > maxMonto + 0.001
                  ? `El monto no puede superar los ${currentSymbol} ${maxMonto.toFixed(2)} pendientes`
                  : montoNum <= 0
                    ? "El monto debe ser mayor a 0.00"
                    : `Máximo a pagar: ${currentSymbol} ${maxMonto.toFixed(2)}`
            }
            InputProps={{
              startAdornment: (
                <Typography
                  sx={{ color: "#667085", mr: "4px", fontSize: "14px" }}
                >
                  {currentSymbol}
                </Typography>
              ),
            }}
            sx={textFieldSx}
          />
        </Box>
      )}

      {/* Cuentas cargo */}
      <Box
        sx={{
          p: "16px",
          border: "1px solid #EAECF0",
          borderRadius: "14px",
          backgroundColor: "#F8FAFC",
        }}
      >
        <Typography
          sx={{
            color: "#14205B",
            fontSize: "14px",
            fontWeight: 700,
            mb: "4px",
          }}
        >
          Cuenta para el cargo
        </Typography>
        <Typography sx={{ color: "#667085", fontSize: "12px", mb: "14px" }}>
          Selecciona la cuenta bancaria correspondiente a la moneda del pago.
        </Typography>

        {esObligacionMixta ? (
          <Stack spacing={2}>
            <Box>
              <Typography sx={cuentaLabelSx}>
                Cuota · {monedaCuentaPrincipal}
              </Typography>
              <AccountSelect
                options={cuentas}
                value={cuenta}
                onChange={setCuenta}
                isLoading={loadingCuentas}
                placeholder={`Buscar cuenta en ${monedaCuentaPrincipal === "USD" ? "dólares" : "soles"}...`}
              />
            </Box>
            <Box>
              <Typography sx={cuentaLabelSx}>
                Comisión administrativa · {monedaCuentaComision}
              </Typography>
              <AccountSelect
                options={cuentasComision}
                value={cuentaComision}
                onChange={setCuentaComision}
                isLoading={loadingCuentasComision}
                placeholder={`Buscar cuenta en ${monedaCuentaComision === "USD" ? "dólares" : "soles"}...`}
              />
            </Box>
          </Stack>
        ) : (
          <Box>
            <Typography sx={cuentaLabelSx}>
              Cuenta en {monedaCuentaPrincipal}
            </Typography>
            <AccountSelect
              options={cuentas}
              value={cuenta}
              onChange={setCuenta}
              isLoading={loadingCuentas}
              placeholder={`Buscar cuenta en ${monedaCuentaPrincipal === "USD" ? "dólares" : "soles"}...`}
            />
          </Box>
        )}
      </Box>
    </Stack>

    <Button
      fullWidth
      variant="contained"
      disabled={!isPaymentReady}
      onClick={onPay}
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
      Pagar
    </Button>
  </Box>
);
