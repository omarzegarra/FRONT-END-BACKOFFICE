"use client";

import { Box, Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material";
import { SabProductsTableRow } from "./SabProductsTableRow";
import type { SabProductsTableProps } from "./interfaces/SabProductsTableProps";

export const SabProductsTable = ({ products, onEdit, onDelete }: SabProductsTableProps) => (
  <Box
    sx={{
      overflowX: "auto",
      border: "1px solid #E2E8F0",
      borderRadius: "12px",
    }}
  >
    <Table sx={{ minWidth: 650 }}>
      <TableHead>
        <TableRow
          sx={{
            backgroundColor: "#EFF6FF",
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
          <TableCell>Código</TableCell>
          <TableCell>Nombre de producto</TableCell>
          <TableCell>Objetivo</TableCell>
          <TableCell sx={{ textAlign: "center", width: "100px" }}>Acciones</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {products.map((product) => (
          <SabProductsTableRow key={product.id} product={product} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </TableBody>
    </Table>
  </Box>
);
