"use client";

import { Box, Typography, Paper } from "@mui/material";
import { useRouter } from "next/navigation";
import type { Lead, LeadsTabId, ClaimLead } from "../interfaces/Leads";
import {
  LeadDetailSectionHeader,
  LeadDetailConsumerInfo,
  LeadClaimAdditions,
} from "../components/LeadDetail";import { useLeadDetail } from "../hooks/useLeadDetail";

interface LeadDetailContainerProps {
  leadId: string;
  tabId: LeadsTabId;
}

export const LeadDetailContainer = ({
  leadId,
  tabId,
}: LeadDetailContainerProps) => {
  const router = useRouter();

  const { data: lead, isLoading } = useLeadDetail({ leadId, tabId });

  const handleBack = () => {
    router.back();
  };

  if (isLoading) {
    return (
      <Box sx={{ p: 4, textAlign: "center" }}>
        <Typography>Cargando información del lead...</Typography>
      </Box>
    );
  }

  if (!lead) {
    return (
      <Box sx={{ p: 4, textAlign: "center" }}>
        <Typography>No se encontró información del lead.</Typography>
        <Typography
          onClick={handleBack}
          sx={{ color: "primary.main", cursor: "pointer", mt: 2 }}
        >
          Volver
        </Typography>
      </Box>
    );
  }

  const claimLead = lead.tabId === "leads-claim" ? (lead as ClaimLead) : null;

  const getPageTitle = () => {
    if (tabId === "leads-contact") return "Detalle de contacto";
    if (tabId === "leads-product") return "Detalle de contacto empresa";
    if (tabId === "leads-claim") return "Detalle de reclamo";
    return "Detalle";
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      <LeadDetailSectionHeader
        tabId={tabId}
        onBack={handleBack}
        pageTitle={getPageTitle()}
      />

      <Paper
        sx={{
          p: 4,
          borderRadius: "16px",
          boxShadow: "none",
          border: "1px solid #E2E8F0",
        }}
      >
        <LeadDetailConsumerInfo lead={lead} />

        {lead.tabId === "leads-claim" && claimLead && (
          <LeadClaimAdditions claimLead={claimLead} />
        )}
      </Paper>
    </Box>
  );
};
