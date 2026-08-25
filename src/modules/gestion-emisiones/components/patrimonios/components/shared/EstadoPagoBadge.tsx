"use client";

import { Box, Typography } from "@mui/material";
import type { EstadoPago } from "modules/gestion-emisiones/types/patrimonioPosicion.types";

const ESTADO_COLORS: Record<EstadoPago, { bg: string; fg: string }> = {
  PENDIENTE: { bg: "#FEF3C7", fg: "#92400E" },
  PARCIAL: { bg: "#FFEDD5", fg: "#C2410C" },
  PAGADO: { bg: "#DCFCE7", fg: "#15803D" },
};

interface EstadoPagoBadgeProps {
  estado: EstadoPago | null;
}

export const EstadoPagoBadge = ({ estado }: EstadoPagoBadgeProps) => {
  if (!estado) return null;
  const colors = ESTADO_COLORS[estado];
  return (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "center",
        px: 1.25,
        py: 0.5,
        borderRadius: "999px",
        bgcolor: colors.bg,
        color: colors.fg,
        fontWeight: 700,
        fontSize: 12,
        letterSpacing: 0.3,
        whiteSpace: "nowrap",
      }}
    >
      <Typography component="span" sx={{ fontSize: 12, fontWeight: 700 }}>
        {estado}
      </Typography>
    </Box>
  );
};
