"use client";

import {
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
import {
  formatMontoPlain,
  simboloMoneda,
} from "modules/gestion-emisiones/utils/format.utils";
import type { EstadoPago } from "modules/gestion-emisiones/types/patrimonioPosicion.types";

export interface ResumenItem {
  label: string;
  value: string;
}

export type DetalleItem =
  | { label: string; type: "amount"; value: number }
  | { label: string; type: "percent"; value: number }
  | { label: string; type: "number"; value: number }
  | { label: string; type: "text"; value: string };

interface ConfirmacionPagoModalProps {
  open: boolean;
  title: string;
  subtitle?: string;
  resumen: ResumenItem[];
  detalle: DetalleItem[];
  totalLabel: string;
  totalValue: number;
  totalOriginal?: number;
  moneda: "PEN" | "USD";
  onClose: () => void;
  onConfirm: () => void;
  disabled?: boolean;
  estadoPago?: EstadoPago | null;
  montoEditable?: boolean;
  montoValue?: number | null;
  montoMax?: number;
  onMontoChange?: (value: number | null) => void;
}

const ESTADO_COLORS: Record<EstadoPago, { bg: string; fg: string }> = {
  PENDIENTE: { bg: "#FEF3C7", fg: "#92400E" },
  PARCIAL: { bg: "#FFEDD5", fg: "#C2410C" },
  PAGADO: { bg: "#DCFCE7", fg: "#15803D" },
};

const Amount = ({ value, moneda }: { value: number; moneda: string }) => (
  <Typography
    sx={{
      color: "#344054",
      fontWeight: 700,
      whiteSpace: "nowrap",
    }}
  >
    {simboloMoneda(moneda)}
    {formatMontoPlain(value)}
  </Typography>
);

const renderDetalle = (item: DetalleItem, moneda: string) => {
  const right =
    item.type === "amount" ? (
      <Box sx={{ color: "#344054", fontWeight: 700 }}>
        <Amount value={item.value} moneda={moneda} />
      </Box>
    ) : (
      <Typography sx={{ color: "#344054", fontWeight: 700 }}>
        {item.type === "percent"
          ? `${item.value.toLocaleString("es-PE", { maximumFractionDigits: 2 })}%`
          : item.value}
      </Typography>
    );
  return (
    <Box
      key={item.label}
      sx={{
        display: "flex",
        justifyContent: "space-between",
        gap: 2,
        flexWrap: "wrap",
        py: 1.25,
      }}
    >
      <Typography sx={{ color: "#667085", fontWeight: 500 }}>
        {item.label}
      </Typography>
      {right}
    </Box>
  );
};

export const ConfirmacionPagoModal = ({
  open,
  title,
  subtitle = "Revisa el resumen antes de confirmar la operación.",
  resumen,
  detalle,
  totalLabel,
  totalValue,
  totalOriginal,
  moneda,
  onClose,
  onConfirm,
  disabled,
  estadoPago,
  montoEditable = false,
  montoValue = null,
  montoMax = 0,
  onMontoChange,
}: ConfirmacionPagoModalProps) => {
  const valorMonto = montoValue ?? null;
  const montoError =
    montoEditable && valorMonto !== null && valorMonto > montoMax
      ? `No puede exceder el saldo pendiente (${simboloMoneda(moneda)}${formatMontoPlain(montoMax)}).`
      : null;
  const confirmDisabled = disabled || Boolean(montoError);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          width: "min(640px, calc(100vw - 32px))",
          maxWidth: "calc(100vw - 32px)",
          maxHeight: "calc(100vh - 32px)",
          borderRadius: "16px",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          boxSizing: "border-box",
        },
      }}
    >
      <DialogTitle
        sx={{ px: 3, pt: 3, pb: 1.5, position: "relative", flexShrink: 0 }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: 2,
            minWidth: 0,
            pr: "40px",
          }}
        >
          <Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                flexWrap: "wrap",
              }}
            >
              <Typography
                variant="h5"
                sx={{ color: "#14205B", fontWeight: 700, lineHeight: 1.25 }}
              >
                {title}
              </Typography>
              {estadoPago ? (
                <Box
                  component="span"
                  sx={{
                    px: 1.25,
                    py: 0.5,
                    borderRadius: "999px",
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: 0.3,
                    bgcolor: ESTADO_COLORS[estadoPago].bg,
                    color: ESTADO_COLORS[estadoPago].fg,
                  }}
                >
                  {estadoPago}
                </Box>
              ) : null}
            </Box>
            <Typography sx={{ color: "#667085", mt: "7px", fontSize: 14 }}>
              {subtitle}
            </Typography>
          </Box>
          <ButtonCloseModal onClose={onClose} />
        </Box>
      </DialogTitle>

      <DialogContent
        sx={{
          px: 3,
          pb: 3,
          overflowX: "hidden",
          minHeight: 0,
          overflowY: "auto",
          boxSizing: "border-box",
          "& > *": { maxWidth: "100%" },
          "@media (max-width: 480px)": { px: 2, pb: 2 },
        }}
      >
        {resumen.length > 0 ? (
          <Box
            sx={{
              mt: 2,
              p: 2.5,
              borderRadius: 2,
              bgcolor: "#F8FAFC",
              border: "1px solid #E4E7EC",
              minWidth: 0,
            }}
          >
            {resumen.map((item) => (
              <Box key={item.label}>
                <Typography sx={{ color: "#667085", fontSize: 13 }}>
                  {item.label}
                </Typography>
                <Typography sx={{ color: "#14205B", fontWeight: 600 }}>
                  {item.value || "-"}
                </Typography>
              </Box>
            ))}
          </Box>
        ) : null}

        <Box sx={{ mt: 2, minWidth: 0 }}>
          {detalle.map((item) => renderDetalle(item, moneda))}
        </Box>

        {montoEditable ? (
          <Box sx={{ mt: 2, minWidth: 0 }}>
            <Typography
              sx={{ color: "#667085", fontWeight: 500, fontSize: 14, mb: 1 }}
            >
              Monto a pagar
            </Typography>
            <TextField
              type="number"
              fullWidth
              placeholder="Ingrese el monto a pagar"
              value={
                valorMonto === null || !Number.isFinite(valorMonto)
                  ? ""
                  : valorMonto
              }
              onChange={(event) => {
                const value = event.target.value;
                onMontoChange?.(value === "" ? null : Number(value));
              }}
              error={Boolean(montoError)}
              helperText={
                montoError ??
                `Máximo permitido: ${simboloMoneda(moneda)}${formatMontoPlain(montoMax)}`
              }
              sx={{
                "& .MuiInputBase-root": { borderRadius: "10px" },
                "& .MuiFormHelperText-root": { mt: 0.5 },
              }}
            />
          </Box>
        ) : null}

        <Divider sx={{ my: 1.5 }} />

        <Box
          sx={{
            mt: 1.5,
            borderRadius: 2,
            border: "2px solid #14205B",
            color: "#14205B",
            overflow: "hidden",
            width: "100%",
            boxSizing: "border-box",
            minWidth: 0,
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
              px: 2.5,
              py: 1.75,
              flexWrap: "wrap",
              "@media (max-width: 480px)": {
                px: 2,
                py: 1.5,
              },
            }}
          >
            <Typography sx={{ fontWeight: 600, fontSize: 14 }}>
              {totalLabel}
            </Typography>
            <Typography
              sx={{
                fontWeight: 800,
                fontSize: 20,
                minWidth: 0,
                maxWidth: "100%",
                overflowWrap: "anywhere",
              }}
            >
              {simboloMoneda(moneda)}
              {formatMontoPlain(totalValue)}
            </Typography>
          </Box>
          {typeof totalOriginal === "number" &&
          Math.abs(totalOriginal - totalValue) > 0.005 ? (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 2,
                px: 2.5,
                py: 1,
                borderTop: "1px solid #E4E7EC",
                bgcolor: "#F8FAFC",
                flexWrap: "wrap",
                "@media (max-width: 480px)": {
                  px: 2,
                },
              }}
            >
              <Typography sx={{ color: "#667085", fontSize: 13 }}>
                Total original
              </Typography>
              <Typography
                sx={{ color: "#344054", fontWeight: 700, fontSize: 13 }}
              >
                {simboloMoneda(moneda)}
                {formatMontoPlain(totalOriginal)}
              </Typography>
            </Box>
          ) : null}
        </Box>

        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            flexWrap: "wrap",
            gap: 1.5,
            mt: 3,
          }}
        >
          <Button
            variant="outlined"
            onClick={onClose}
            sx={{
              textTransform: "none",
              borderRadius: "10px",
              height: 44,
              px: 3.5,
              borderColor: "#D0D5DD",
              color: "#14205B",
              fontWeight: 600,
              "&:hover": { borderColor: "#98A2B3", backgroundColor: "#F9FAFB" },
            }}
          >
            Cancelar
          </Button>
          <Button
            variant="contained"
            onClick={onConfirm}
            disabled={confirmDisabled}
            sx={{
              textTransform: "none",
              borderRadius: "10px",
              height: 44,
              px: 4,
              fontWeight: 600,
              boxShadow: "0 4px 12px rgba(20,32,91,0.25)",
            }}
          >
            Confirmar pago
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
};
