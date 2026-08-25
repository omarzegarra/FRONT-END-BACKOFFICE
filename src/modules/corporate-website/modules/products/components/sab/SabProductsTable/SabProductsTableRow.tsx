"use client";

import { useState } from "react";
import {
  TableRow,
  TableCell,
  Box,
  IconButton,
  Tooltip,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from "@mui/material";
import { EditPencilIcon, TrashIcon } from "@global/icons";
import type { CompanyProduct } from "modules/corporate-website/modules/products/interfaces/Products";

interface SabProductsTableRowProps {
  product: CompanyProduct;
  onEdit?: (product: CompanyProduct) => void;
  onDelete?: (product: CompanyProduct) => void;
}

export const SabProductsTableRow = ({
  product,
  onEdit,
  onDelete,
}: SabProductsTableRowProps) => {
  const [deleteOpen, setDeleteOpen] = useState(false);

  return (
  <TableRow
    sx={{
      backgroundColor: "#ffffff",
      borderBottom: "1px solid #E2E8F0",
      height: "72px",
      "& .MuiTableCell-root": {
        padding: "14px 16px",
        verticalAlign: "middle",
        backgroundColor: "inherit",
        borderBottom: "none",
      },
    }}
  >
    <TableCell sx={{ fontWeight: 500, color: "#1e293b" }}>
      {product.code}
    </TableCell>
    <TableCell sx={{ fontWeight: 500, color: "#2563EB" }}>
      {product.name}
    </TableCell>
    <TableCell sx={{ color: "#64748B", fontSize: "14px", maxWidth: "450px" }}>
      <Tooltip
        title={product.objective}
        arrow
        placement="top-start"
        slotProps={{
          tooltip: {
            sx: {
              maxWidth: 600,
              fontSize: "14px",
              padding: "12px 16px",
              backgroundColor: "#1e293b",
              boxShadow: "0px 4px 20px rgba(0,0,0,0.15)",
            },
          },
          arrow: {
            sx: {
              color: "#1e293b",
            },
          },
        }}
      >
        <Typography
          sx={{
            fontSize: "14px",
            color: "#1e293b",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "normal",
            lineHeight: 1.5,
          }}
        >
          {product.objective}
        </Typography>
      </Tooltip>
    </TableCell>
    <TableCell sx={{ textAlign: "center", width: "100px" }}>
      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <Tooltip title="Editar">
          <IconButton
            onClick={() => onEdit?.(product)}
            sx={{ color: "#14205B", padding: "8px" }}
            aria-label="Editar producto"
          >
            <EditPencilIcon sx={{ fontSize: "20px" }} />
          </IconButton>
        </Tooltip>
        <Tooltip title="Eliminar">
          <IconButton
            onClick={() => setDeleteOpen(true)}
            sx={{ color: "#DC2626", padding: "8px" }}
            aria-label="Eliminar producto"
          >
            <TrashIcon sx={{ fontSize: "20px" }} />
          </IconButton>
        </Tooltip>
      </Box>
    </TableCell>

    <Dialog
      open={deleteOpen}
      onClose={() => setDeleteOpen(false)}
      PaperProps={{
        sx: { borderRadius: "16px", padding: "8px", maxWidth: 420 },
      }}
    >
      <DialogTitle sx={{ fontSize: "16px", fontWeight: 700, color: "#1E293B" }}>
        ¿Estás seguro que deseas eliminar este producto?
      </DialogTitle>
      <DialogContent>
        <Typography sx={{ fontSize: "14px", color: "#64748B" }}>
          Estás a punto de eliminar{" "}
          <strong style={{ color: "#1E293B" }}>{product.name}</strong>. Esta
          acción no se puede deshacer.
        </Typography>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2, gap: 1 }}>
        <Button
          variant="outlined"
          onClick={() => setDeleteOpen(false)}
          sx={{
            borderRadius: "10px",
            textTransform: "none",
            borderColor: "#E2E8F0",
            color: "#64748B",
            "&:hover": { borderColor: "#CBD5E1" },
          }}
        >
          Cancelar
        </Button>
        <Button
          variant="contained"
          onClick={() => {
            setDeleteOpen(false);
            onDelete?.(product);
          }}
          sx={{
            borderRadius: "10px",
            textTransform: "none",
            backgroundColor: "#DC2626",
            "&:hover": { backgroundColor: "#B91C1C" },
          }}
        >
          Eliminar
        </Button>
      </DialogActions>
    </Dialog>
  </TableRow>
  );
};
