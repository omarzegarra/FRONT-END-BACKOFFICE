"use client";

import { Box, Typography, Button } from "@mui/material";
import { PageHeader } from "modules/corporate-website/shared/PageHeader";
import { LIST_SECTION_STYLES } from "modules/corporate-website/constants";
import { DocumentUploadIcon, PlusIcon } from "@global/icons";
import { ConfigurationTable } from "./components/ConfigurationTable";
import type { ConfigurationSectionData } from "./interfaces/ConfigurationSectionData";
import type { ConfigurationSectionProps } from "./interfaces/ConfigurationSectionProps";

const EMPTY_ICON_BG = "#EFF6FF";
const EMPTY_ICON_COLOR = "#2563EB";

export const ConfigurationSection = ({
  companySlug,
  companyLabel,
  onCreateSection,
  sections,
  onActionSection,
  onToggleStatus,
  onDeleteSection,
  isLoading,
}: ConfigurationSectionProps) => {
  const hasSections = sections.length > 0;
  const showFondoColumn = companySlug === "saf" && sections.some((s) => s.fondoId && s.fondoId !== "0");

  if (isLoading) {
    return (
      <Box
        sx={{
          marginTop: 4,
          ...LIST_SECTION_STYLES.whiteCard,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: 520,
        }}
      >
        <Typography>Cargando configuraciones...</Typography>
      </Box>
    );
  }

  return (
    <>
      <Box
        sx={{
          marginTop: 1,
          ...LIST_SECTION_STYLES.whiteCard,
          display: "flex",
          flexDirection: "column",
          gap: 3,
        }}
      >
        <PageHeader
          contentOnly
          breadcrumbItems={[
            { label: "Inicio", href: "/intranet/" },
            {
              label: "Mantenimiento Web Coril",
              href: "/intranet/corporate-website",
            },
            {
              label: "Configuración",
              href: "/intranet/corporate-website/products/configuracion",
            },
            { label: companyLabel },
          ]}
          pageTitle={`Configuración - ${companyLabel}`}
          action={{
            label: "Crear sección",
            onClick: onCreateSection,
            icon: <PlusIcon sx={{ fontSize: 20 }} />,
          }}
        />
      </Box>

      {hasSections ? (
        <Box sx={{ marginTop: 4 }}>
          <ConfigurationTable
            sections={sections}
            onAction={onActionSection}
            onToggleStatus={onToggleStatus}
            onDelete={onDeleteSection}
            showFondoColumn={showFondoColumn}
          />
        </Box>
      ) : (
        <Box
          sx={{
            marginTop: 4,
            ...LIST_SECTION_STYLES.whiteCard,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            minHeight: 520,
            gap: 3,
          }}
        >
          <Box
            sx={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              backgroundColor: EMPTY_ICON_BG,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <DocumentUploadIcon
              sx={{ fontSize: 40, color: EMPTY_ICON_COLOR }}
              aria-hidden
            />
          </Box>
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: "18px",
              lineHeight: 1.4,
              color: "#1e293b",
              textAlign: "center",
            }}
          >
            No hay tipos de documentos todavía
          </Typography>
          <Button
            variant="contained"
            startIcon={<PlusIcon sx={{ fontSize: 20 }} />}
            onClick={onCreateSection}
            sx={{
              height: 50,
              px: 3,
              backgroundColor: "#2563EB",
              borderRadius: "8px",
              textTransform: "none",
              fontWeight: 600,
              boxShadow: "none",
              "&:hover": {
                backgroundColor: "#1d4ed8",
                boxShadow: "none",
              },
            }}
          >
            Crear sección
          </Button>
        </Box>
      )}
    </>
  );
};
