"use client";

import { Box, Typography, CircularProgress } from "@mui/material";
import { SharedDocumentsTable } from "../../shared";
import { AttachDocumentModal } from "../../shared/AttachDocumentModal";
import { useSegmentDocuments } from "../../../hooks/useSegmentDocuments";

interface SafDocumentsTableProps {
  companySlug?: string;
  productoId?: number;
  idFondo?: string | null;
}

export function SafDocumentsTable({ companySlug = "saf", productoId, idFondo }: SafDocumentsTableProps) {
  const {
    documentsList,
    attachedDocuments,
    isLoading,
    isSaving,
    error,
    isAttachModalOpen,
    selectedDocumentName,
    selectedDocumentCode,
    openAttachModal,
    closeAttachModal,
    saveDocument,
  } = useSegmentDocuments(companySlug, productoId, idFondo);

  if (isLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          py: 6,
        }}
      >
        <CircularProgress size={32} sx={{ color: "#2563EB" }} />
        <Typography sx={{ ml: 2, color: "#64748B", fontSize: "14px" }}>
          Cargando documentos...
        </Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
        <Typography sx={{ color: "#EF4444", fontSize: "14px" }}>
          {error}
        </Typography>
      </Box>
    );
  }

  if (documentsList.length === 0) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
        <Typography sx={{ color: "#94A3B8", fontSize: "14px" }}>
          No se encontraron documentos configurados para esta empresa
        </Typography>
      </Box>
    );
  }

  return (
    <>
      <SharedDocumentsTable
        documentsList={documentsList}
        onAttach={openAttachModal}
        attachedDocuments={attachedDocuments}
      />
      <AttachDocumentModal
        open={isAttachModalOpen}
        onClose={closeAttachModal}
        documentName={selectedDocumentName}
        initialValues={attachedDocuments[selectedDocumentCode]}
        onSave={saveDocument}
      />
    </>
  );
}
