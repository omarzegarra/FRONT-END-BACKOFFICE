"use client";

import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";
import { BusinessesTableRow } from "./BusinessesTableRow";
import { BusinessesDataTableProps } from "../interfaces/BusinessesDataTableProps";

export const BusinessesDataTable = ({
  businesses,
  imageErrors,
  onTogglePublished,
  onEdit,
  setImageError,
}: BusinessesDataTableProps) => (
  <Box
    sx={{
      borderRadius: "12px",
      overflowX: "auto",
      overflowY: "hidden",
      border: "1px solid #E2E8F0",
      "&::-webkit-scrollbar": { height: 6 },
      "&::-webkit-scrollbar-thumb": {
        backgroundColor: "#CBD5E1",
        borderRadius: "8px",
      },
    }}
  >
    <Table sx={{ minWidth: 980 }}>
      <TableHead>
        <TableRow
          sx={{
            backgroundColor: "#F1F5F9",
            height: "72px",
            "& .MuiTableCell-root": {
              padding: "14px 16px",
              verticalAlign: "middle",
              borderBottom: "1px solid #E2E8F0",
              fontWeight: 600,
              fontSize: "14px",
              color: "#2563EB",
              lineHeight: 1.2,
            },
          }}
        >
          <TableCell>Nombre de empresa</TableCell>
          <TableCell>Abreviatura</TableCell>
          <TableCell sx={{ textAlign: "center" }}>Logo</TableCell>
          <TableCell sx={{ textAlign: "center" }}>Color</TableCell>
          <TableCell sx={{ textAlign: "center" }}>¿Publicado?</TableCell>
          <TableCell sx={{ textAlign: "center" }}>N° de Orden</TableCell>
          <TableCell sx={{ textAlign: "center" }}>Acciones</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {businesses.map((business) => (
          <BusinessesTableRow
            key={business.id}
            business={business}
            imageErrors={imageErrors}
            onTogglePublished={onTogglePublished}
            onEdit={onEdit}
            setImageError={setImageError}
          />
        ))}
      </TableBody>
    </Table>
  </Box>
);
