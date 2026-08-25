"use client";

import { Box } from "@mui/material";
import {
  ImportantFactsConfirmationModal,
  ImportantFactsFilters,
  ImportantFactsTable,
  VerHechoImportancia,
  VerHechoImportanciaDetalle,
} from "./components";
import { useImportantFactsScreenModel } from "../hooks/useImportantFactsScreenModel";

export const ImportantFacts = () => {
  const {
    viewMode,
    filtersProps,
    tableProps,
    detailViewProps,
    editViewProps,
    deleteModalProps,
  } = useImportantFactsScreenModel("registry");

  return (
    <Box>
      {viewMode === "list" ? (
        <>
          <ImportantFactsFilters {...filtersProps} />

          <ImportantFactsTable {...tableProps} />

          <ImportantFactsConfirmationModal
            open={deleteModalProps.open}
            onClose={deleteModalProps.onClose}
            onConfirm={deleteModalProps.onConfirmDelete}
            title="Eliminar hecho de importancia"
            content="¿Estás seguro que deseas eliminar este registro?"
            question=""
            labelPrimary="Eliminar"
            labelSecundary="Cancelar"
            isPending={deleteModalProps.deleting}
          />
          
        </>
      ) : viewMode === "view" &&
        ["P", "PENDIENTE", "O", "OBSERVADO", "F", "A", "APROBADO"].includes(String(detailViewProps.estado).toUpperCase()) ? (
        <VerHechoImportanciaDetalle {...detailViewProps} />
      ) : (
        <VerHechoImportancia {...editViewProps} />
      )}
    </Box>
  );
};
