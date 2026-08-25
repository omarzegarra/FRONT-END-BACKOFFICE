"use client";

import { ArrowBackIcon } from "@global/icons/ArrowBackIcon";
import { Box, IconButton, Typography } from "@mui/material";
import {
  Breadcrumb,
  type BreadcrumbItem,
} from "modules/gestion-emisiones/shared/Breadcrumb";

export type PatrimonioCrumb = BreadcrumbItem;

interface PatrimoniosPageHeaderProps {
  items: PatrimonioCrumb[];
  title: string;
  onBack: () => void;
}

export const PatrimoniosPageHeader = ({
  items,
  title,
  onBack,
}: PatrimoniosPageHeaderProps) => (
  <Box
    sx={{
      backgroundColor: "#FFFFFF",
      borderRadius: "10px",
      borderBottom: "1px solid #E4E7EC",
      mb: "24px",
    }}
  >
    <Breadcrumb items={items} />

    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        px: "24px",
        py: "16px",
      }}
    >
      <IconButton
        onClick={onBack}
        sx={{ color: "#14205B", p: 0 }}
        aria-label="Volver"
      >
        <ArrowBackIcon />
      </IconButton>
      <Typography
        component="h1"
        sx={{ color: "#14205B", fontWeight: 700, fontSize: "28px" }}
      >
        {title}
      </Typography>
    </Box>
  </Box>
);
