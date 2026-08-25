import { Box, Paper, Typography } from "@mui/material";
import { SearchableSelect } from "modules/gestion-emisiones/shared/SearchableSelect";
import { Breadcrumb } from "modules/gestion-emisiones/shared/Breadcrumb";
import { PatrimonioOption } from "modules/gestion-emisiones/types/patrimonioPosicion.types";

interface Props {
  searchTerm: string;
  selectedPatrimonio: PatrimonioOption | null;
  options: PatrimonioOption[];
  isSearching: boolean;
  onSearch: (value: string) => void;
  onSelect: (value: string) => void;
}

export const PatrimonioSearch = ({
  searchTerm,
  selectedPatrimonio,
  options,
  isSearching,
  onSearch,
  onSelect,
}: Props) => (
  <Paper
    elevation={0}
    sx={{
      borderRadius: "10px",
      boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.05)",
      overflow: "hidden",
      mb: "24px",
    }}
  >
    <Breadcrumb
      items={[
        {
          label: "Gestión de Emisiones",
          href: "/intranet/gestion-emisiones",
        },
        {
          label: "Patrimonios",
          href: selectedPatrimonio
            ? "/intranet/gestion-emisiones/patrimonios"
            : undefined,
        },
        ...(selectedPatrimonio ? [{ label: selectedPatrimonio.codsubg }] : []),
      ]}
    />

    <Box sx={{ p: "16px 20px 24px" }}>
      <Box sx={{ mb: "8px" }}>
        <Box>
          <Typography
            sx={{ color: "#14205B", fontSize: "32px", fontWeight: 700 }}
          >
            Posición del patrimonio
          </Typography>
          <Typography sx={{ color: "#667085", fontSize: "18px", mt: "4px" }}>
            Gestiona y visualiza las emisiones registradas por patrimonio
          </Typography>
        </Box>
      </Box>

      <Typography
        sx={{
          mb: "8px",
          fontSize: "14px",
          fontWeight: 500,
          color: "#667085",
        }}
      >
        Seleccione un patrimonio
      </Typography>
      <SearchableSelect
        options={options}
        value={selectedPatrimonio?.value ?? ""}
        onChange={onSelect}
        onSearch={onSearch}
        isLoading={isSearching}
        placeholder="Busca por código o nombre del patrimonio..."
        loadingText="Buscando patrimonio..."
        noOptionsText="No se encontraron patrimonios"
      />
    </Box>
  </Paper>
);
