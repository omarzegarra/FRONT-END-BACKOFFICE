"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import { SafProductsTableRow } from "./SafProductsTableRow";
import type { SafProduct } from "modules/corporate-website/modules/products/interfaces/Products";

interface SafProductsTableProps {
  products: SafProduct[];
  onEdit?: (product: SafProduct) => void;
  onDelete?: (product: SafProduct) => void;
}

const TABLE_HEAD_CELL_SX = {
  backgroundColor: "#EBF7FF",
  color: "#1E293B",
  fontWeight: 700,
  fontSize: "12px",
  textTransform: "none",
  padding: "16px",
  borderBottom: "1px solid #E2E8F0",
};

export const SafProductsTable = ({
  products,
  onEdit,
  onDelete,
}: SafProductsTableProps) => {
  return (
    <TableContainer
      component={Paper}
      sx={{
        boxShadow: "none",
        border: "1px solid #E2E8F0",
        borderRadius: "16px",
        overflowX: "auto",
      }}
    >
      <Table sx={{ minWidth: 650 }} aria-label="SAF products table">
        <TableHead>
          <TableRow>
            <TableCell sx={TABLE_HEAD_CELL_SX}>Fondo</TableCell>
            <TableCell sx={TABLE_HEAD_CELL_SX}>Tipo</TableCell>
            <TableCell sx={TABLE_HEAD_CELL_SX}>RUC</TableCell>
            <TableCell sx={TABLE_HEAD_CELL_SX}>Código</TableCell>
            <TableCell sx={TABLE_HEAD_CELL_SX}>Nombre de producto</TableCell>
            <TableCell sx={TABLE_HEAD_CELL_SX}>Objetivo</TableCell>
            <TableCell sx={TABLE_HEAD_CELL_SX}>Plazo de duración</TableCell>
            <TableCell sx={TABLE_HEAD_CELL_SX}>Rentabilidad</TableCell>
            <TableCell sx={TABLE_HEAD_CELL_SX} align="center">
              Acciones
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {products.map((product) => (
            <SafProductsTableRow
              key={product.id}
              product={product}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
