"use client";

import { Box } from "@mui/material";
import { Breadcrumb } from "modules/gestion-emisiones/shared/Breadcrumb";
import { EmisionesTableFilterBar } from "modules/gestion-emisiones/shared/EmisionesTableFilterBar";
import { EmisionesSelectorCard } from "../components/EmisionesSelectorCard";
import { EmisionesResultsHeader } from "../components/EmisionesResultsHeader";
import { EmisionesTable } from "../components/EmisionesTable";
import { EmisionesEmptyState } from "../components/EmisionesEmptyState";
import { usePatrimoniosQuery } from "modules/gestion-emisiones/hooks/queries/usePatrimoniosQuery";
import { useDashboard } from "modules/gestion-emisiones/hooks/features/useDashboard";

interface Props {
  patrimonioSlug: string;
  title: string;
  mode?: "emisiones" | "revision";
}

export const DashboardContainer = ({ patrimonioSlug, title, mode }: Props) => {
  const {
    tableData,
    rawCount,
    uniqueInstruments,
    isSuccess,
    isLoadingEmisiones,
    pagina,
    fila,
    total,
    setPagina,
    setFila,
    estadoFilter,
    monedaFilter,
    sortBy,
    tipoInstrumentoFilter,
    handleFilterBarChange,
    handleClearFilters,
    hasActiveFilters,
    handleSelectPatrimonio,
    handleRegisterClick,
  } = useDashboard(patrimonioSlug, mode);

  const { data: patrimonios = [], isLoading } = usePatrimoniosQuery();

  return (
    <Box sx={{ mt: "12px" }}>
      <EmisionesSelectorCard
        patrimonios={patrimonios}
        selectedPatrimonio={patrimonioSlug}
        onSelect={handleSelectPatrimonio}
        isLoading={isLoading}
        title={title}
      >
        <Breadcrumb
          items={[
            {
              label: "Gestión de Emisiones",
              href: "/intranet/gestion-emisiones",
            },
            {
              label: mode === "revision" ? "Revisión" : "Emisiones",
              href: `/intranet/gestion-emisiones/${mode}`,
            },
            ...(patrimonioSlug ? [{ label: patrimonioSlug }] : []),
          ]}
        />
      </EmisionesSelectorCard>

      <Box sx={{ mt: "32px" }}>
        <EmisionesResultsHeader onRegisterClick={handleRegisterClick} />

        <EmisionesTableFilterBar
          filters={{
            sortBy,
            tipoInstrumento: tipoInstrumentoFilter,
            estado: estadoFilter,
            moneda: monedaFilter,
          }}
          instrumentOptions={uniqueInstruments}
          onFilterChange={handleFilterBarChange}
          onClearFilters={handleClearFilters}
          hasActiveFilters={hasActiveFilters}
          showEstadoFilter={true}
          showMonedaFilter={true}
        />

        {isLoadingEmisiones ? (
          <Box
            sx={{
              textAlign: "center",
              py: "40px",
              color: "#667085",
              fontSize: "14px",
            }}
          >
            Cargando emisiones...
          </Box>
        ) : isSuccess || rawCount > 0 || tableData.length > 0 ? (
          <EmisionesTable
            data={tableData}
            mode={mode}
            pagina={pagina}
            fila={fila}
            total={total}
            onPageChange={setPagina}
            onRowsChange={(val) => {
              setFila(val);
              setPagina(1);
            }}
          />
        ) : (
          <EmisionesEmptyState onRegisterClick={handleRegisterClick} />
        )}
      </Box>
    </Box>
  );
};
