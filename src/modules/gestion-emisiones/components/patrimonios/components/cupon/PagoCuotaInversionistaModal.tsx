"use client";

import { useRef } from "react";
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  TextField,
  Typography,
} from "@mui/material";
import { ButtonCloseModal } from "@ui/Atoms/ButtonCloseModal/ButtonCloseModal";
import { AccountIdentity, AccountSelect } from "../shared/AccountSelect";
import { CuponPaymentComponentSwitch } from "modules/gestion-emisiones/shared/CuponPaymentComponentSwitch";
import { formatMontoJunto } from "modules/gestion-emisiones/utils/format.utils";
import type { useCuponInversionistaPage } from "modules/gestion-emisiones/hooks/features/useCuponInversionistaPage";
import type { DeudaCuotaInversionistaResponse } from "modules/gestion-emisiones/types/patrimonioPosicion.types";

interface Props {
  model: ReturnType<typeof useCuponInversionistaPage>;
}

const componentLabels = {
  "1": "Amortización",
  "2": "Interés",
  "3": "Cupón completo",
} as const;

export const PagoCuotaInversionistaModal = ({ model }: Props) => {
  const {
    cuotaSeleccionada,
    currency,
    tasaEfectiva,
    montoPago,
    setMontoPago,
    montoIngresado,
    montoMaximo,
    componentePago,
    setComponentePago,
    componentesDisponibles,
    retencionPago,
    montoFinal,
    soloRetencion,
    retentionAccountOptions,
    cuentaRetencion,
    setCuentaRetencion,
    selectedAccount,
    isLoadingRetencion,
    isSubmitting,
    cerrarModal,
    onConfirmPago,
  } = model;

  const activeCuotaRef = useRef<DeudaCuotaInversionistaResponse | null>(null);
  if (cuotaSeleccionada) {
    activeCuotaRef.current = cuotaSeleccionada;
  }
  const cuota = cuotaSeleccionada ?? activeCuotaRef.current;

  const montoInvalido =
    Boolean(cuotaSeleccionada) &&
    !isSubmitting &&
    !soloRetencion &&
    (montoIngresado <= 0 ||
      montoIngresado > montoMaximo ||
      (componentePago === "3" && montoIngresado !== montoMaximo));
  const disabled =
    !cuotaSeleccionada ||
    (tasaEfectiva > 0 && !cuentaRetencion) ||
    (!soloRetencion && !selectedAccount) ||
    montoInvalido ||
    isSubmitting;
  const cerrarSiDisponible = () => {
    if (!isSubmitting) cerrarModal();
  };

  const montoDisponiblePorComponente =
    componentePago === "1"
      ? (cuota?.disponibleAmortizacion ?? 0)
      : componentePago === "2"
        ? (cuota?.disponibleInteres ?? 0)
        : (cuota?.disponibleTotal ?? 0);
  const etiquetaComponente = componentLabels[componentePago];

  return (
    <Dialog
      open={Boolean(cuotaSeleccionada)}
      onClose={cerrarSiDisponible}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          width: "min(680px, calc(100vw - 32px))",
          borderRadius: "20px",
          overflow: "hidden",
        },
      }}
    >
      <DialogTitle sx={{ px: { xs: 2.5, sm: 3.5 }, pt: 3.25, pb: 1.5 }}>
        <Typography sx={{ color: "#14205B", fontSize: 23, fontWeight: 800 }}>
          {soloRetencion
            ? "Completar retención"
            : "Pagar cuota del inversionista"}
        </Typography>
        <Typography sx={{ color: "#667085", fontSize: 14, mt: 0.5 }}>
          Cuota {cuota?.nroCuota ?? "-"} · Revise los importes y las cuentas
          antes de confirmar.
        </Typography>
        <ButtonCloseModal onClose={cerrarSiDisponible} />
      </DialogTitle>

      <DialogContent sx={{ px: { xs: 2.5, sm: 3.5 }, pb: 3.5 }}>
        {soloRetencion ? (
          <Alert severity="warning" sx={{ mt: 1, mb: 2.5, borderRadius: 2 }}>
            El cupón ya fue registrado. Esta operación únicamente completará la
            retención pendiente y no duplicará el pago al inversionista.
          </Alert>
        ) : null}

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
            gap: 1.25,
            p: 1.25,
            bgcolor: "#F8FAFC",
            border: "1px solid #E4E7EC",
            borderRadius: 3,
          }}
        >
          <Box
            sx={{
              p: 1.25,
              borderRadius: 2,
              bgcolor: "#FFFFFF",
              border: "1px solid #EAECF0",
            }}
          >
            <Typography sx={{ color: "#667085", fontSize: 12 }}>
              Disponible para amortización
            </Typography>
            <Typography
              sx={{ color: "#14205B", fontSize: 17, fontWeight: 750 }}
            >
              {formatMontoJunto(cuota?.disponibleAmortizacion ?? 0, currency)}
            </Typography>
          </Box>
          <Box
            sx={{
              p: 1.25,
              borderRadius: 2,
              bgcolor: "#FFFFFF",
              border: "1px solid #EAECF0",
            }}
          >
            <Typography sx={{ color: "#667085", fontSize: 12 }}>
              Disponible para interés
            </Typography>
            <Typography
              sx={{ color: "#14205B", fontSize: 17, fontWeight: 750 }}
            >
              {formatMontoJunto(cuota?.disponibleInteres ?? 0, currency)}
            </Typography>
          </Box>
          <Box sx={{ gridColumn: { xs: "auto", sm: "1 / -1" }, px: 0.5 }}>
            <Typography sx={{ color: "#667085", fontSize: 12, mb: 0.4 }}>
              Cuenta de abono del inversionista
            </Typography>
            {selectedAccount ? (
              <AccountIdentity
                compact
                option={{
                  value: selectedAccount.ncta01,
                  cuenta: selectedAccount.ncta01,
                  banco: selectedAccount.cbc301,
                  moneda: currency === "USD" ? "USD" : "SOL",
                }}
              />
            ) : (
              <Typography
                sx={{ color: "#B42318", fontSize: 13, fontWeight: 600 }}
              >
                Cuenta no disponible
              </Typography>
            )}
          </Box>
        </Box>

        {!soloRetencion ? (
          <Box sx={{ mt: 2.5 }}>
            <Typography
              sx={{ color: "#344054", fontSize: 14, fontWeight: 700, mb: 0.75 }}
            >
              Componente a pagar
            </Typography>
            {componentesDisponibles.length > 1 ? (
              <CuponPaymentComponentSwitch
                ariaLabel="Componente de la cuota a pagar"
                value={componentePago}
                onChange={setComponentePago}
                disabled={isSubmitting}
                options={componentesDisponibles.map((component) => ({
                  value: component,
                  label: componentLabels[component],
                }))}
              />
            ) : (
              <Box
                sx={{
                  px: 1.5,
                  py: 1.15,
                  border: "1px solid #D0D5DD",
                  borderRadius: 2,
                  bgcolor: "#F9FAFB",
                  color: "#344054",
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                {etiquetaComponente}
              </Box>
            )}

            <Box sx={{ mt: 2 }}>
              <Typography
                sx={{
                  color: "#344054",
                  fontSize: 14,
                  fontWeight: 700,
                  mb: 0.75,
                }}
              >
                Monto de {etiquetaComponente.toLocaleLowerCase()} a pagar
              </Typography>
              <TextField
                type="number"
                fullWidth
                disabled={isSubmitting || componentePago === "3"}
                value={montoPago ?? ""}
                onChange={(event) =>
                  setMontoPago(
                    event.target.value === ""
                      ? null
                      : Number(event.target.value),
                  )
                }
                inputProps={{ min: 0, step: "0.01" }}
                error={montoInvalido}
                helperText={
                  componentePago === "3"
                    ? `El cupón completo se paga por ${formatMontoJunto(montoDisponiblePorComponente, currency)}.`
                    : `Máximo disponible para ${etiquetaComponente.toLocaleLowerCase()}: ${formatMontoJunto(
                        montoDisponiblePorComponente,
                        currency,
                      )}`
                }
                sx={{ "& .MuiInputBase-root": { borderRadius: "12px" } }}
              />
            </Box>
          </Box>
        ) : null}

        <Box
          sx={{
            mt: 2.5,
            p: 2.25,
            borderRadius: 3,
            border: "1px solid #FEC84B",
            bgcolor: "#FFFAEB",
          }}
        >
          <Box
            sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}
          >
            <Box>
              <Typography
                sx={{ color: "#7A2E0E", fontSize: 14, fontWeight: 750 }}
              >
                Retención automática
              </Typography>
              <Typography sx={{ color: "#93370D", fontSize: 12, mt: 0.25 }}>
                Aplicada sobre el monto de este pago ({tasaEfectiva}%).
              </Typography>
            </Box>
            <Typography
              sx={{ color: "#7A2E0E", fontSize: 18, fontWeight: 800 }}
            >
              {formatMontoJunto(retencionPago, currency)}
            </Typography>
          </Box>
          <Box sx={{ mt: 2 }}>
            <Typography
              sx={{ color: "#344054", fontSize: 13, fontWeight: 650, mb: 0.75 }}
            >
              Cuenta de la Sociedad Titulizadora
            </Typography>
            <AccountSelect
              options={retentionAccountOptions}
              value={cuentaRetencion}
              onChange={setCuentaRetencion}
              isLoading={isLoadingRetencion}
              isDisabled={isSubmitting}
              placeholder="Seleccione la cuenta para la retención"
            />
          </Box>
        </Box>

        {!soloRetencion ? (
          <>
            <Divider sx={{ my: 2.5 }} />
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 2,
                px: 2.5,
                py: 2,
                border: "2px solid #14205B",
                borderRadius: 3,
              }}
            >
              <Box>
                <Typography
                  sx={{ color: "#667085", fontSize: 12, fontWeight: 650 }}
                >
                  MONTO NETO AL INVERSIONISTA
                </Typography>
                <Typography sx={{ color: "#667085", fontSize: 12 }}>
                  {componentePago === "3"
                    ? "Cupón completo menos retención"
                    : `Monto de ${etiquetaComponente.toLocaleLowerCase()} menos retención`}
                </Typography>
              </Box>
              <Typography
                sx={{ color: "#14205B", fontSize: 22, fontWeight: 850 }}
              >
                {formatMontoJunto(montoFinal, currency)}
              </Typography>
            </Box>
          </>
        ) : null}

        <Box
          sx={{ display: "flex", justifyContent: "flex-end", gap: 1.5, mt: 3 }}
        >
          <Button
            variant="outlined"
            onClick={cerrarSiDisponible}
            disabled={isSubmitting}
            sx={{
              textTransform: "none",
              borderRadius: "10px",
              px: 3.5,
              height: 44,
            }}
          >
            Cancelar
          </Button>
          <Button
            variant="contained"
            onClick={onConfirmPago}
            disabled={disabled}
            sx={{
              textTransform: "none",
              borderRadius: "10px",
              px: 4,
              height: 44,
              fontWeight: 700,
            }}
          >
            {isSubmitting
              ? "Registrando..."
              : soloRetencion
                ? "Registrar retención"
                : "Confirmar pago"}
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
};
