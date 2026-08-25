"use client";

import { Grid, Typography, Paper } from "@mui/material";
import { DetailItem } from "./DetailItem";
import type { Lead, ClaimLead } from "../../interfaces/Leads";

interface LeadDetailConsumerInfoProps {
  lead: Lead;
}

const SECTION_TITLE_COLOR = "#1B2559";

export const LeadDetailConsumerInfo = ({
  lead,
}: LeadDetailConsumerInfoProps) => {
  const claimLead = lead.tabId === "leads-claim" ? (lead as ClaimLead) : null;

  return (
    <>
      <Typography
        variant="subtitle1"
        sx={{
          fontWeight: 700,
          color: SECTION_TITLE_COLOR,
          mb: 4,
          fontSize: "1.125rem",
        }}
      >
        1. Identificación del consumidor reclamante
      </Typography>

      <Grid container spacing={3}>
        {lead.tabId === "leads-contact" ? (
          <>
            <Grid item xs={12} md={4}>
              <DetailItem label="Nombres y apellidos" value={lead.name} />
              <DetailItem label="Empresa" value={lead.company} />
            </Grid>
            <Grid item xs={12} md={4}>
              <DetailItem label="Teléfono" value={lead.phone} />
              <DetailItem label="Fecha" value={lead.date} />
            </Grid>
            <Grid item xs={12} md={4}>
              <DetailItem label="Correo" value={lead.email} />
              <DetailItem label="Hora" value={lead.time} />
            </Grid>
          </>
        ) : lead.tabId === "leads-product" ? (
          <>
            <Grid item xs={12} md={4}>
              <DetailItem label="Nombres y apellidos" value={lead.name} />
              <DetailItem label="Empresa" value={lead.company} />
              <DetailItem label="Fecha" value={lead.date} />
            </Grid>
            <Grid item xs={12} md={4}>
              <DetailItem label="Teléfono" value={lead.phone} />
              <DetailItem
                label="Fondo de inversión"
                value={lead.fondoInversion}
              />
              <DetailItem label="Hora" value={lead.time} />
            </Grid>
            <Grid item xs={12} md={4}>
              <DetailItem label="Correo" value={lead.email} />
              <DetailItem label="Producto" value={lead.product} />
            </Grid>
          </>
        ) : (
          <>
            <Grid item xs={12} md={4}>
              <DetailItem label="Nombres y apellidos" value={lead.name} />
              <DetailItem
                label="Nº de documento"
                value={claimLead?.documentNumber}
              />
              <DetailItem label="Departamento" value={claimLead?.department} />
              <DetailItem label="DNI del tutor" value={claimLead?.tutorDni} />
            </Grid>
            <Grid item xs={12} md={4}>
              <DetailItem label="Teléfono" value={lead.phone} />
              <DetailItem label="Empresa" value={lead.company} />
              <DetailItem label="Dirección" value={claimLead?.address} />
            </Grid>
            <Grid item xs={12} md={4}>
              <DetailItem label="Correo" value={lead.email} />
              <DetailItem label="Provincia" value={claimLead?.province} />
              <DetailItem
                label="Nombre del tutor"
                value={claimLead?.tutorName}
              />
            </Grid>
          </>
        )}
      </Grid>
    </>
  );
};
