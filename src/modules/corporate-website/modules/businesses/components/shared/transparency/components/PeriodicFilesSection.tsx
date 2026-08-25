"use client";

import {
  Box,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Tooltip,
} from "@mui/material";
import { PlusIcon, PencilLineIcon } from "@global/icons";
import { TrashIcon } from "@heroicons/react/24/outline";
import dayjs from "dayjs";
import "dayjs/locale/es";
import { CustomModalConfirmation } from "@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation";
import { AddPeriodicFileModal } from "./AddPeriodicFileModal";
import { usePeriodicTransparencyFiles } from "../hooks/usePeriodicTransparencyFiles";

dayjs.locale("es");

const TABLE_HEAD_CELL_SX = {
  backgroundColor: "#EBF7FF",
  color: "#0A3D8D",
  fontWeight: 700,
  fontSize: "12px",
  textTransform: "none",
  padding: "16px",
  border: "1px solid #EBF7FF",
};

const fileNameFromPath = (path?: string | null) => {
  if (!path) return "";
  return path.includes("/") ? path.split("/").pop() ?? path : path;
};

const formatPeriodo = (periodo: string) => {
  const label = dayjs(periodo).format("MMMM YYYY");
  return label.charAt(0).toUpperCase() + label.slice(1);
};

interface PeriodicFilesSectionProps {
  companyId: number;
}

export const PeriodicFilesSection = ({ companyId }: PeriodicFilesSectionProps) => {
  const {
    items,
    modalOpen,
    editingItem,
    openAddModal,
    openEditModal,
    closeModal,
    submit,
    isDeleteModalOpen,
    deleting,
    requestDelete,
    cancelDelete,
    confirmDelete,
  } = usePeriodicTransparencyFiles(companyId);

  return (
    <Box sx={{ width: "100%", display: "flex", flexDirection: "column", gap: 2, mt: 2 }}>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        flexWrap="wrap"
        gap={2}
      >
        <Typography sx={{ fontWeight: 450, color: "#14205B", fontSize: "16px" }}>
          Agregar archivo o enlace
        </Typography>
        <Button
          type="button"
          variant="outlined"
          size="small"
          onClick={openAddModal}
          startIcon={<PlusIcon sx={{ fontSize: 18 }} />}
          sx={{
            textTransform: "none",
            fontWeight: 450,
            fontSize: "0.875rem",
            borderRadius: "8px",
            padding: "6px 20px",
            borderColor: "#2563EB",
            color: "#2563EB",
            backgroundColor: "transparent",
            "&:hover": {
              borderColor: "#1d4ed8",
              backgroundColor: "rgba(37, 99, 235, 0.04)",
            },
          }}
        >
          Agregar
        </Button>
      </Box>

      {items.length > 0 && (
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
                <TableCell sx={TABLE_HEAD_CELL_SX}>Nombre de documento o enlace</TableCell>
                <TableCell sx={TABLE_HEAD_CELL_SX}>Periodo</TableCell>
                <TableCell sx={TABLE_HEAD_CELL_SX}>Documento</TableCell>
                <TableCell sx={{ ...TABLE_HEAD_CELL_SX, textAlign: "center" }}>
                  Acciones
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {items.map((item) => (
                <TableRow
                  key={item.id}
                  sx={{
                    backgroundColor: "#ffffff",
                    "&:last-child td": { borderBottom: "none" },
                  }}
                >
                  <TableCell sx={{ fontSize: "14px", color: "#1e293b", py: 1.5, maxWidth: 240 }}>
                    <Tooltip title={item.title}>
                      <Box
                        component="span"
                        sx={{
                          display: "block",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {item.title}
                      </Box>
                    </Tooltip>
                  </TableCell>
                  <TableCell sx={{ fontSize: "14px", color: "#475569", py: 1.5 }}>
                    {formatPeriodo(item.periodo)}
                  </TableCell>
                  <TableCell sx={{ fontSize: "14px", py: 1.5, maxWidth: 200 }}>
                    {item.filePath && (
                      <Tooltip title={fileNameFromPath(item.filePath)}>
                        <a
                          href={item.filePath}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline"
                          style={{
                            display: "block",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                            color: "#1164E7",
                          }}
                        >
                          {fileNameFromPath(item.filePath)}
                        </a>
                      </Tooltip>
                    )}
                  </TableCell>
                  <TableCell sx={{ py: 1.5 }}>
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 0.5 }}>
                      <IconButton
                        size="small"
                        onClick={() => openEditModal(item)}
                      >
                        <PencilLineIcon sx={{ fontSize: 18 }} />
                      </IconButton>
                      <IconButton
                        size="small"
                        className="hover:bg-red-50"
                        sx={{ color: "#EF4444" }}
                        onClick={() => requestDelete(item.id)}
                      >
                        <TrashIcon className="w-[18px] h-[18px]" />
                      </IconButton>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <AddPeriodicFileModal
        open={modalOpen}
        companyId={companyId}
        editingItem={editingItem}
        onClose={closeModal}
        onSubmit={submit}
      />

      <CustomModalConfirmation
        open={isDeleteModalOpen}
        onClose={cancelDelete}
        onConfirm={confirmDelete}
        title="¿Eliminar documento?"
        content="El documento dejará de mostrarse en el sitio público."
        question="¿Deseas continuar con la eliminación?"
        labelPrimary={deleting ? "Eliminando..." : "Eliminar"}
        labelSecundary="Cancelar"
      />
    </Box>
  );
};
