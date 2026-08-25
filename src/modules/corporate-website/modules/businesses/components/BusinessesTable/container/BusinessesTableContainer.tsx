"use client";

import { Box } from "@mui/material";
import { useBusinessesTable } from "../../../hooks/useBusinessesTable";
import { BusinessesTable } from "../components/BusinessesTable";

export const BusinessesTableContainer = () => {
  const tableState = useBusinessesTable();
  return (
    <Box className="h-full">
      <BusinessesTable
        businesses={tableState.businesses}
        imageErrors={tableState.imageErrors}
        isLoading={tableState.isLoading}
        error={tableState.error}
        onTogglePublished={tableState.onTogglePublished}
        onEdit={tableState.onEdit}
        setImageError={tableState.setImageError}
      />
    </Box>
  );
};
