import {
  Box,
  Chip,
  FormControl,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";
import type { CronogramaVersion } from "modules/gestion-emisiones/types/cronograma.types";

interface Props {
  versiones: CronogramaVersion[];
  value: number;
  onChange: (version: number) => void;
}

const formatearFechaVersion = (fecha?: string) => {
  if (!fecha) return "-";

  const coincidencia = fecha.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return coincidencia
    ? `${coincidencia[3]}/${coincidencia[2]}/${coincidencia[1]}`
    : fecha;
};

export const CronogramaVersionSelector = ({
  versiones,
  value,
  onChange,
}: Props) => {
  const seleccionada =
    versiones.find((item) => item.version === value) ?? versiones[0];

  if (!seleccionada || versiones.length <= 1) return null;

  const titulo =
    seleccionada.version === 0
      ? "Cronograma original"
      : `Reprogramaci\u00f3n ${seleccionada.version}`;
  const vigente = seleccionada.estado === "VIGENTE";

  const renderRango = (fechaInicio?: string, fechaFin?: string) =>
    `${formatearFechaVersion(fechaInicio)} \u2014 ${formatearFechaVersion(fechaFin)}`;

  return (
    <Box sx={{ mb: "16px", maxWidth: "440px" }}>
      <Typography
        sx={{ mb: "6px", color: "#344054", fontSize: "13px", fontWeight: 700 }}
      >
        {"Versi\u00f3n del cronograma"}
      </Typography>
      <FormControl fullWidth size="small">
        <Select
          value={String(seleccionada.version)}
          onChange={(event) => onChange(Number(event.target.value))}
          renderValue={() => (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                pr: "8px",
              }}
            >
              <Box>
                <Typography
                  sx={{ color: "#14205B", fontSize: "14px", fontWeight: 700 }}
                >
                  {titulo}
                </Typography>
                <Typography sx={{ color: "#667085", fontSize: "11px" }}>
                  {renderRango(seleccionada.fechaInicio, seleccionada.fechaFin)}
                </Typography>
              </Box>
              <Chip
                label={vigente ? "Vigente" : "Hist\u00f3rico"}
                size="small"
                sx={{
                  height: "22px",
                  fontSize: "10px",
                  fontWeight: 700,
                  bgcolor: vigente ? "#ECFDF3" : "#F2F4F7",
                  color: vigente ? "#027A48" : "#475467",
                }}
              />
            </Box>
          )}
          MenuProps={{
            disableAutoFocusItem: true,
            PaperProps: {
              sx: {
                mt: "6px",
                maxHeight: "320px",
                borderRadius: "10px",
                boxShadow: "0 12px 24px rgba(16, 24, 40, 0.14)",
              },
            },
          }}
          sx={{
            height: "62px",
            borderRadius: "10px",
            bgcolor: "#FFFFFF",
            "& .MuiSelect-select": {
              py: "8px",
              display: "flex",
              alignItems: "center",
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: "#1164E7",
              borderWidth: "2px",
            },
          }}
        >
          {versiones.map((version) => {
            const optionTitle =
              version.version === 0
                ? "Cronograma original"
                : `Reprogramaci\u00f3n ${version.version}`;
            const optionVigente = version.estado === "VIGENTE";

            return (
              <MenuItem
                key={`${version.version}-${version.serie}`}
                value={String(version.version)}
                sx={{ py: "10px", px: "14px" }}
              >
                <Box
                  sx={{
                    display: "flex",
                    width: "100%",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "12px",
                  }}
                >
                  <Box>
                    <Typography
                      sx={{
                        color: "#14205B",
                        fontSize: "14px",
                        fontWeight: 700,
                      }}
                    >
                      {optionTitle}
                    </Typography>
                    <Typography sx={{ color: "#667085", fontSize: "12px" }}>
                      {renderRango(version.fechaInicio, version.fechaFin)}
                    </Typography>
                  </Box>
                  <Chip
                    label={optionVigente ? "Vigente" : "Hist\u00f3rico"}
                    size="small"
                    sx={{
                      height: "22px",
                      fontSize: "10px",
                      fontWeight: 700,
                      bgcolor: optionVigente ? "#ECFDF3" : "#F2F4F7",
                      color: optionVigente ? "#027A48" : "#475467",
                    }}
                  />
                </Box>
              </MenuItem>
            );
          })}
        </Select>
      </FormControl>
    </Box>
  );
};
