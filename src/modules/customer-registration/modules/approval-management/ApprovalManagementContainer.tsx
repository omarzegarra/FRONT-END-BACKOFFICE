"use client";

import { useState } from "react";
import { Box, Tab, Tabs } from "@mui/material";
import { PendingIndividualTable } from "./components/PendingIndividualTable";
import { PendingLotesTable } from "./components/PendingLotesTable";
import { PendingEliminacionTable } from "./components/PendingEliminacionTable";
import { useGetPendingIndividual } from "./hooks/useGetPendingIndividual";
import { useGetPendingLotes } from "./hooks/useGetPendingLotes";
import { useGetPendingEliminacion } from "./hooks/useGetPendingEliminacion";

export const ApprovalManagementContainer = () => {
  const [activeTab, setActiveTab] = useState<"individual" | "lotes" | "eliminacion">("individual");
  const { totalElement: totalIndividual } = useGetPendingIndividual();
  const { totalElement: totalLotes } = useGetPendingLotes();
  const { totalElement: totalEliminacion } = useGetPendingEliminacion();

  return (
    <div className="space-y-4">


      <Box sx={{ backgroundColor: "#fff", borderRadius: "10px" }}>
        <Tabs value={activeTab} onChange={(_, value) => setActiveTab(value)} sx={{ paddingX: "16px" }}>
          <Tab
            label={totalIndividual > 0 ? `Individuales (${totalIndividual})` : "Individuales"}
            value="individual"
          />
          <Tab
            label={totalLotes > 0 ? `Carga Masiva (${totalLotes})` : "Carga Masiva"}
            value="lotes"
          />
          <Tab
            label={totalEliminacion > 0 ? `Aprobación de Eliminación (${totalEliminacion})` : "Aprobación de Eliminación"}
            value="eliminacion"
          />
        </Tabs>
      </Box>

      {activeTab === "individual" && <PendingIndividualTable />}
      {activeTab === "lotes" && <PendingLotesTable />}
      {activeTab === "eliminacion" && <PendingEliminacionTable />}
    </div>
  );
};
