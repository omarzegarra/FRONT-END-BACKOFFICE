"use client";

import { useState } from "react";
import {
  TableRow,
  TableCell,
  Box,
  IconButton,
  Tooltip,
  Typography,
  Popover,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from "@mui/material";
import { EditPencilIcon, SearchIcon, TrashIcon } from "@global/icons";
import type { SafProduct } from "modules/corporate-website/modules/products/interfaces/Products";

interface SafProductsTableRowProps {
  product: SafProduct;
  onEdit?: (product: SafProduct) => void;
  onDelete?: (product: SafProduct) => void;
}

export const SafProductsTableRow = ({
  product,
  onEdit,
  onDelete,
}: SafProductsTableRowProps) => {
  const [plazoAnchor, setPlazoAnchor] = useState<HTMLElement | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const handlePlazoOpen = (event: React.MouseEvent<HTMLElement>) => {
    setPlazoAnchor(event.currentTarget);
  };

  return (
    <TableRow
      sx={{
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #E2E8F0",
        "& .MuiTableCell-root": {
          padding: "16px",
          borderBottom: "none",
          fontSize: "13px",
          color: "#1E293B",
        },
      }}
    >
      <TableCell>{product.fondo}</TableCell>
      <TableCell>{product.tipo}</TableCell>
      <TableCell>{product.ruc}</TableCell>
      <TableCell>{product.code}</TableCell>
      <TableCell sx={{ color: "#2563EB !important", fontWeight: 500 }}>
        {product.name}
      </TableCell>
      <TableCell sx={{ maxWidth: "250px" }}>
        <Tooltip
          title={product.objective}
          arrow
          placement="top-start"
          slotProps={{
            tooltip: {
              sx: {
                maxWidth: 600,
                fontSize: "13px",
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
              fontSize: "13px",
              color: "#1E293B",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "normal",
              lineHeight: 1.4,
            }}
          >
            {product.objective}
          </Typography>
        </Tooltip>
      </TableCell>
      <TableCell align="center">
        <IconButton
          onClick={handlePlazoOpen}
          size="small"
          sx={{ color: "#14205B" }}
        >
          <SearchIcon
            sx={{ fontSize: 18, fill: "none", stroke: "currentColor" }}
          />
        </IconButton>
      </TableCell>
      <TableCell sx={{ maxWidth: "150px" }}>
        <Tooltip
          title={product.rentabilidad}
          arrow
          placement="top-start"
          slotProps={{
            tooltip: {
              sx: {
                maxWidth: 400,
                fontSize: "13px",
                padding: "10px 14px",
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
            noWrap
            sx={{
              fontSize: "13px",
              color: "#1E293B",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {product.rentabilidad}
          </Typography>
        </Tooltip>
      </TableCell>
      <TableCell align="center">
        <Box sx={{ display: "flex", justifyContent: "center", gap: 0.5 }}>
          <Tooltip title="Editar">
            <IconButton
              onClick={() => onEdit?.(product)}
              sx={{ color: "#14205B" }}
              size="small"
            >
              <EditPencilIcon sx={{ fontSize: 18 }} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Eliminar">
            <IconButton
              onClick={() => setDeleteOpen(true)}
              sx={{ color: "#DC2626", width: 30, height: 30 }}
              size="small"
            >
              <TrashIcon sx={{ fontSize: 20 }} />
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

      <Popover
        open={Boolean(plazoAnchor)}
        anchorEl={plazoAnchor}
        onClose={() => setPlazoAnchor(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        transformOrigin={{ vertical: "top", horizontal: "center" }}
        PaperProps={{
          sx: {
            p: 2,
            maxWidth: 300,
            borderRadius: "12px",
            boxShadow: "0px 10px 15px -3px rgba(0,0,0,0.1)",
            border: "1px solid #E2E8F0",
            mt: 1,
            "&::before": {
              content: '""',
              position: "absolute",
              top: -8,
              left: "50%",
              transform: "translateX(-50%)",
              borderLeft: "8px solid transparent",
              borderRight: "8px solid transparent",
              borderBottom: "8px solid #E2E8F0",
            },
            "&::after": {
              content: '""',
              position: "absolute",
              top: -7,
              left: "50%",
              transform: "translateX(-50%)",
              borderLeft: "7px solid transparent",
              borderRight: "7px solid transparent",
              borderBottom: "7px solid white",
            },
          },
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
          <Typography
            sx={{ fontSize: "13px", color: "#1E293B", fontWeight: 500 }}
          >
            Plazo de duración: {product.plazoDetail.duracion}
          </Typography>
          <Typography sx={{ fontSize: "13px", color: "#1E293B" }}>
            A partir del: {product.plazoDetail.apartirDe}
          </Typography>
          <Typography sx={{ fontSize: "13px", color: "#1E293B" }}>
            Fecha de vigencia hasta: {product.plazoDetail.fechaVigencia}
          </Typography>
        </Box>
      </Popover>
    </TableRow>
  );
};
