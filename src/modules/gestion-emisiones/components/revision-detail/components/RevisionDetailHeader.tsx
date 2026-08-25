"use client";
import { Box, Typography, Chip } from "@mui/material";
import { usePatrimoniosQuery } from "modules/gestion-emisiones/hooks/queries/usePatrimoniosQuery";

interface Props {
  patrimonioSlug: string;
  estado: string;
}

const normalizeLabel = (estado: string): string => {
  if (estado === "Autorizado") return "Vigente";
  if (estado === "Rechazado" || estado === "2" || estado === "RECHAZADO") return "Rechazado";
  return estado || "Pendiente";
};

const getStatusStyles = (estado: string) => {
  const normalized = normalizeLabel(estado);
  switch (normalized) {
    case "Pendiente":
      return { backgroundColor: "#FFFAE1", color: "#D4A017" };
    case "Vigente":
      return { backgroundColor: "#E1F9F0", color: "#28C76F" };
    case "Rechazado":
      return { backgroundColor: "#FCEAE9", color: "#EA5455" };
    default:
      return { backgroundColor: "#F2F4F7", color: "#667085" };
  }
};

export const RevisionDetailHeader = ({ patrimonioSlug, estado }: Props) => {
  const { data: patrimonios = [] } = usePatrimoniosQuery();
  const patrimonio = patrimonios.find((p) => p.value === patrimonioSlug);
  const patrimonioLabel = patrimonio ? patrimonio.label : patrimonioSlug;
  const label = normalizeLabel(estado);
  return (
    <Box sx={{ mb: "32px" }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography
          sx={{ color: "#14205B", fontWeight: 700, fontSize: "20px" }}
        >
          Patrimonio: {patrimonioLabel}
        </Typography>
        <Chip
          label={label}
          sx={{
            ...getStatusStyles(estado || "Pendiente"),
            fontWeight: 700,
            borderRadius: "6px",
            height: "32px",
            fontSize: "14px",
            px: "10px",
          }}
        />
      </Box>
    </Box>
  );
};