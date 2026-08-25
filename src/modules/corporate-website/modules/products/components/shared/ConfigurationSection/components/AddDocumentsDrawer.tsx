"use client";

import React from "react";
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Tooltip,
} from "@mui/material";
import { PlusIcon, CloseIcon, EditPencilIcon } from "@global/icons";
import { TrashIcon } from "@heroicons/react/24/outline";
import { CustomSwitch } from "modules/corporate-website/shared/CustomSwitch";

interface DocumentItem {
  id: string;
  name: string;
  code: string;
  status: "active" | "inactive";
}

interface AddDocumentsDrawerProps {
  open: boolean;
  onClose: () => void;
  sectionTitle?: string;
  onAddDocument: () => void;
  onEditDocument?: (doc: DocumentItem) => void;
  onDeleteDocument?: (doc: DocumentItem) => void;
  documents?: DocumentItem[];
  onToggleDocumentStatus?: (doc: DocumentItem) => void;
}

const TABLE_HEADER_SX = {
  fontWeight: 700,
  fontSize: "13px",
  color: "#14205B",
  backgroundColor: "#EBF7FF",
  py: 1.5,
  borderBottom: "none",
};

export const AddDocumentsDrawer = ({
  open,
  onClose,
  onAddDocument,
  onEditDocument,
  onDeleteDocument,
  documents = [],
  onToggleDocumentStatus,
}: AddDocumentsDrawerProps) => {
  const hasDocuments = documents.length > 0;

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: { xs: "100%", sm: 500, md: 600 },
          borderRadius: "16px 0 0 16px",
          padding: 4,
          display: "flex",
          flexDirection: "column",
          gap: 3,
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <Box>
          <Typography
            variant="h5"
            sx={{ fontWeight: 700, color: "#14205B", mb: 0.5 }}
          >
            Agregar documentos
          </Typography>
          <Typography sx={{ color: "#64748B", fontSize: "14px" }}>
            Gestiona los documentos
          </Typography>
        </Box>
        <IconButton
          onClick={onClose}
          sx={{
            border: "1px solid #E2E8F0",
            width: 32,
            height: 32,
            color: "#64748B",
          }}
        >
          <CloseIcon sx={{ fontSize: 18 }} />
        </IconButton>
      </Box>

      {hasDocuments && (
        <TableContainer
          sx={{
            borderRadius: "12px",
            border: "1px solid #E2E8F0",
            overflow: "hidden",
          }}
        >
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell sx={TABLE_HEADER_SX}>Nombre del documento</TableCell>
                <TableCell sx={TABLE_HEADER_SX}>Código</TableCell>
                <TableCell sx={TABLE_HEADER_SX}>Estado</TableCell>
                <TableCell sx={{ ...TABLE_HEADER_SX, textAlign: "center" }}>
                  Acciones
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {documents.map((doc, index) => (
                <TableRow
                  key={doc.id}
                  sx={{
                    backgroundColor: index % 2 === 0 ? "white" : "#F8FAFC",
                    "&:last-child td": { borderBottom: "none" },
                  }}
                >
                  <TableCell
                    sx={{ fontSize: "14px", color: "#1e293b", py: 1.5 }}
                  >
                    {doc.name}
                  </TableCell>
                  <TableCell
                    sx={{ fontSize: "14px", color: "#475569", py: 1.5 }}
                  >
                    {doc.code}
                  </TableCell>
                  <TableCell sx={{ py: 1.5 }}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                      }}
                    >
                      <CustomSwitch
                        checked={doc.status === "active"}
                        onChange={() => onToggleDocumentStatus?.(doc)}
                      />
                      <Box
                        sx={{
                          display: "inline-flex",
                          alignItems: "center",
                          px: 1.5,
                          py: 0.5,
                          borderRadius: "4px",
                          backgroundColor:
                            doc.status === "active" ? "#DCFCE7" : "#FEE2E2",
                          color: doc.status === "active" ? "#166534" : "#991B1B",
                          fontSize: "12px",
                          fontWeight: 600,
                        }}
                      >
                        {doc.status === "active" ? "Activo" : "Inactivo"}
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell sx={{ py: 1.5 }}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 0.5,
                      }}
                    >
                      <Tooltip title="Editar">
                        <IconButton
                          size="small"
                          sx={{ color: "#14205B" }}
                          onClick={() => onEditDocument?.(doc)}
                        >
                          <EditPencilIcon sx={{ fontSize: 18 }} />
                        </IconButton>
                      </Tooltip>
                      {onDeleteDocument && (
                        <Tooltip title="Eliminar">
                          <IconButton
                            size="small"
                            className="hover:bg-red-50"
                            sx={{ color: "#EF4444" }}
                            onClick={() => onDeleteDocument(doc)}
                          >
                            <TrashIcon className="w-[18px] h-[18px]" />
                          </IconButton>
                        </Tooltip>
                      )}
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <Box
        sx={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: hasDocuments ? "flex-start" : "center",
          gap: 2,
        }}
      >
        <Button
          variant="contained"
          startIcon={<PlusIcon sx={{ fontSize: 20 }} />}
          onClick={onAddDocument}
          sx={{
            height: 48,
            px: 3,
            backgroundColor: "#2563EB",
            borderRadius: "8px",
            textTransform: "none",
            fontWeight: 600,
            boxShadow: "none",
            "&:hover": {
              backgroundColor: "#1d4ed8",
              boxShadow: "none",
            },
          }}
        >
          Agregar documentos
        </Button>

        {!hasDocuments && (
          <Typography
            sx={{ color: "#94A3B8", fontStyle: "italic", textAlign: "center" }}
          >
            No hay documentos agregados todavía
          </Typography>
        )}
      </Box>
    </Drawer>
  );
};
