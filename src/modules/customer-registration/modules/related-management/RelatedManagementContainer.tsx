"use client";

import { useEffect, useState } from "react";
import { Box, Tab, Tabs } from "@mui/material";
import { RelatedManagementFilters } from "./components/RelatedManagementFilters"
import { RelatedManagementTable } from "./components/RelatedManagementTable"
import { RejectedTable } from "./components/RejectedTable";
import { useGetRejected } from "./hooks/useGetRejected";
import { useRelatedPermissions } from "./hooks/useRelatedPermissions";

export const RelatedManagementContainer = () => {
  const [activeTab, setActiveTab] = useState<"registros" | "rechazados">("registros");
  const { permisos } = useRelatedPermissions();
  // "Rechazados" solo es útil para quien puede editar (corregir y reenviar
  // a aprobación) -- se oculta por completo para usuarios solo-lectura.
  const { totalElement: totalRejected } = useGetRejected();

  useEffect(() => {
    if (!permisos.puedeEditar && activeTab === "rechazados") {
      setActiveTab("registros");
    }
  }, [permisos.puedeEditar, activeTab]);

  return (
    <div className="space-y-4">
      <Box sx={{ backgroundColor: "#fff", borderRadius: "10px" }}>
        <Tabs
          value={activeTab}
          onChange={(_, value) => setActiveTab(value)}
          sx={{ paddingX: "16px" }}
        >
          <Tab label="Registros" value="registros" />
          {permisos.puedeEditar && (
            <Tab
              label={totalRejected > 0 ? `Rechazados (${totalRejected})` : "Rechazados"}
              value="rechazados"
              sx={{
                color: "#F87171",
                "&.Mui-selected": { color: "#F87171" },
              }}
            />
          )}
        </Tabs>
      </Box>

      {activeTab === "registros" || !permisos.puedeEditar ? (
        <>
          <RelatedManagementFilters />
          <RelatedManagementTable />
        </>
      ) : (
        <RejectedTable />
      )}
    </div>
  )
}
