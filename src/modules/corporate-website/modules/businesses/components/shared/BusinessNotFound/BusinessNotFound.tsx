"use client";

import { Box, Button, Typography } from "@mui/material";
import Link from "next/link";
import { CORPORATE_WEBSITE_CONTAINER_STYLES } from "modules/corporate-website/constants";

const BUSINESSES_PATH = "/intranet/corporate-website/businesses";

export const BusinessNotFound = () => (
  <Box
    className="flex flex-col h-full"
    sx={CORPORATE_WEBSITE_CONTAINER_STYLES.contentArea}
  >
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: 280,
        gap: 2,
      }}
    >
      <Typography variant="h6" color="text.secondary">
        Empresa no encontrada
      </Typography>
      <Typography variant="body2" color="text.secondary">
        La empresa solicitada no existe o no está disponible en la lista.
      </Typography>
      <Button component={Link} href={BUSINESSES_PATH} variant="contained">
        Volver a Empresas
      </Button>
    </Box>
  </Box>
);
