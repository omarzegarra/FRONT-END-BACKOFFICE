"use client";

import { useMemo, useState } from "react";
import {
  Dialog,
  DialogContent,
  IconButton,
  Typography,
  Button,
  Box,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Pagination,
  Paper,
} from "@mui/material";
import { XMarkIcon, ExclamationTriangleIcon } from "@heroicons/react/24/outline";
import type { BulkErrorItem } from "../../../../types/product-api.types";

const PAGE_SIZE = 10;

export interface BulkUploadPartialErrorModalProps {
  open: boolean;
  onClose: () => void;
  onDownloadReport: () => void;
  successCount?: number;
  errorCount?: number;
  errors?: BulkErrorItem[];
  showDownloadButton?: boolean;
}

export function BulkUploadPartialErrorModal({
  open,
  onClose,
  onDownloadReport,
  successCount = 0,
  errorCount = 0,
  errors = [],
  showDownloadButton = true,
}: BulkUploadPartialErrorModalProps) {
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(errors.length / PAGE_SIZE));

  const paginatedErrors = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return errors.slice(start, start + PAGE_SIZE);
  }, [errors, page]);

  const handleClose = () => {
    setPage(1);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      PaperProps={{
        sx: {
          width: 640,
          maxWidth: "95vw",
          borderRadius: "16px",
          boxShadow: "0 4px 24px rgba(0,0,0,0.12)",
          overflow: "hidden",
        },
      }}
    >
      <IconButton
        aria-label="cerrar"
        onClick={handleClose}
        sx={{
          position: "absolute",
          right: 20,
          top: 20,
          width: 32,
          height: 32,
          borderRadius: "50%",
          backgroundColor: "#fff",
          border: "1px solid #14205B",
          color: "#14205B",
          zIndex: 1,
          "&:hover": { backgroundColor: "rgba(20, 32, 91, 0.06)" },
        }}
      >
        <XMarkIcon className="w-5 h-5" strokeWidth={2.5} />
      </IconButton>

      <DialogContent sx={{ pt: 6, pb: 4, px: 4 }}>
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", mb: 3 }}>
          <ExclamationTriangleIcon
            className="w-14 h-14"
            style={{ color: "#F6A523", marginBottom: "16px" }}
            strokeWidth={1.5}
          />
          <Typography sx={{ fontWeight: 700, fontSize: "1.35rem", color: "#14205B", mb: 1 }}>
            Carga completada con observaciones
          </Typography>
          <Typography sx={{ fontSize: "0.95rem", color: "#64748B", textAlign: "center" }}>
            Revise el detalle de las filas con errores.
          </Typography>
        </Box>

        <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mb: 3 }}>
          <Chip
            label={`${successCount} filas correctas`}
            sx={{
              backgroundColor: "#DCFCE7",
              color: "#166534",
              fontWeight: 600,
              fontSize: "0.875rem",
              px: 1,
            }}
          />
          <Chip
            label={`${errorCount} filas incorrectas`}
            sx={{
              backgroundColor: "#FEE2E2",
              color: "#991B1B",
              fontWeight: 600,
              fontSize: "0.875rem",
              px: 1,
            }}
          />
        </Box>

        {errors.length > 0 && (
          <>
            <TableContainer
              component={Paper}
              sx={{ boxShadow: "none", border: "1px solid #E2E8F0", borderRadius: "8px", mb: 2 }}
            >
              <Table size="small">
                <TableHead sx={{ backgroundColor: "#F8FAFC" }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700, color: "#14205B", width: 80 }}>
                      Fila
                    </TableCell>
                    <TableCell sx={{ fontWeight: 700, color: "#14205B", width: 140 }}>
                      Código
                    </TableCell>
                    <TableCell sx={{ fontWeight: 700, color: "#14205B" }}>Motivo</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {paginatedErrors.map((err, idx) => (
                    <TableRow key={`${err.fila}-${idx}`}>
                      <TableCell sx={{ color: "#334155" }}>{err.fila}</TableCell>
                      <TableCell sx={{ color: "#334155" }}>{err.codigo ?? "-"}</TableCell>
                      <TableCell sx={{ color: "#334155" }}>
                        {err.campo ? `${err.campo}: ${err.motivo}` : err.motivo}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            {totalPages > 1 && (
              <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
                <Pagination
                  count={totalPages}
                  page={page}
                  onChange={(_, value) => setPage(value)}
                  color="primary"
                  size="small"
                />
              </Box>
            )}
          </>
        )}

        {showDownloadButton && (
          <Button
            fullWidth
            variant="contained"
            onClick={onDownloadReport}
            sx={{
              textTransform: "none",
              fontWeight: 700,
              fontSize: "1rem",
              borderRadius: "8px",
              backgroundColor: "#2563EB",
              color: "#fff",
              py: 1.5,
              boxShadow: "none",
              "&:hover": { backgroundColor: "#1d4ed8", boxShadow: "none" },
            }}
          >
            Descargar reporte de errores
          </Button>
        )}
      </DialogContent>
    </Dialog>
  );
}
