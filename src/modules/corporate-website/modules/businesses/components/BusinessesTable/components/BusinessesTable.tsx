"use client";

import { Box, CircularProgress, Alert } from "@mui/material";
import { BusinessesTableHeader } from "./BusinessesTableHeader";
import { BusinessesDataTable } from "./BusinessesDataTable";
import { BusinessesDataTableProps } from "../interfaces/BusinessesDataTableProps";

export const BusinessesTable = ({
  businesses,
  imageErrors,
  isLoading = false,
  error = null,
  onTogglePublished,
  onEdit,
  setImageError,
}: BusinessesDataTableProps) => (
  <Box>
    <BusinessesTableHeader />
    {isLoading && (
      <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
        <CircularProgress />
      </Box>
    )}
    {error && !isLoading && (
      <Alert severity="error" sx={{ mx: 2, mb: 2 }}>
        {error}
      </Alert>
    )}
    {!isLoading && !error && (
      <BusinessesDataTable
        businesses={businesses}
        imageErrors={imageErrors}
        onTogglePublished={onTogglePublished}
        onEdit={onEdit}
        setImageError={setImageError}
      />
    )}
  </Box>
);