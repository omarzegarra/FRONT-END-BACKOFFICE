import { useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import { toast } from "react-toastify";
import { useImportantFacts } from "./useImportantFacts";
import { useImportantFactsActions } from "./useImportantFactsActions";
import { ImportantFactsViewMode, useImportantFactsViewState } from "./useImportantFactsViewState";
import { exportImportantFactsExcel } from "../services/important-facts.service";
import { downloadFile } from "@global/utils/donwloadFile.util";
import {
  IImportantFactsFilter,
  IFondoItem,
  IFondoSinHDIItem,
  IImportantFactsRowDisplay,
} from "../interfaces/important-facts.interface";

// El export solo distingue A (Aprobado) / O (Observado) / P (Pendiente).
// El filtro "Aprobado" de la búsqueda usa el código legacy "F" (se mergea con "A" para listar),
// pero para el export siempre corresponde enviar "A".
const mapEstadoToExportStatus = (estado: string): string | undefined => {
  if (!estado) return undefined;
  if (estado === "F") return "A";
  return estado;
};

export interface ImportantFactsFiltersModel {
  form: IImportantFactsFilter;
  setForm: Dispatch<SetStateAction<IImportantFactsFilter>>;
  optionsAnio: { codigo: string; descripcion: string }[];
  optionsMes: { codigo: string; descripcion: string }[];
  optionsEstados: { codigo: string; descripcion: string }[];
  optionsOferta: { codigo: string; descripcion: string }[];
  optionsFondos: { codigo: string; descripcion: string }[];
  loadingFondos: boolean;
  onSubmit: (currentForm: IImportantFactsFilter) => void | Promise<void>;
  onNuevo: () => void;
  onOfertaChange?: (value: string) => void;
  onExportExcel: () => void | Promise<void>;
  exportingExcel: boolean;
}

export interface ImportantFactsTableModel {
  data: IImportantFactsRowDisplay[];
  loading: boolean;
  page: number;
  rowsPerPage: number;
  onPageChange: (page: number) => void;
  onRowsPerPageChange: (size: number) => void;
  onVer: (id: number | string) => void;
  onEdit: (id: number | string) => void;
  onDelete: (id: number | string) => void;
  onApprove?: (id: number | string) => void;
  onObserve?: (id: number | string) => void;
  canEdit?: boolean;
  canDelete?: boolean;
  canApprove?: boolean;
  canObserve?: boolean;
}

export interface ImportantFactsDetailModel {
  fondos: IFondoItem[];
  fecha: string;
  estado: string;
  resumen: string;
  observacion: string;
  onBack: () => void;
  onEdit: () => void;
  canApprove: boolean;
  canObserve: boolean;
  onApprove: () => void;
  onObserve: () => void;
}

export interface ImportantFactsEditModel {
  fondos: IFondoItem[];
  loadingFondos: boolean;
  totalElements: number;
  totalPages: number;
  urlParams: { page: number; size: number };
  onUrlParamsChange: (data: Partial<{ page: number; size: number }>) => void;
  editSessionKey: number;
  idRecord: number;
  defaultDate: string;
  defaultSummary: string;
  defaultObservations: string;
  recordEstado: string;
  defaultWithoutHDI: boolean;
  defaultWithoutHdiFondos: IFondoItem[];
  title: string;
  description: string;
  submitLabel?: string;
  onBack: () => Promise<void>;
  onSave: (result: {
    id: number;
    status: string;
    date: string;
    summary: string;
    observations: string;
    fundsListing: string;
  }) => Promise<void>;
}

export interface ImportantFactsSinHdiModel {
  open: boolean;
  onClose: () => void;
  data: IFondoSinHDIItem[];
  page: number;
  rowsPerPage: number;
  onPageChange: (page: number) => void;
  onRowsPerPageChange: (size: number) => void;
  onToggleSelection: (index: number) => void;
  onToggleSelectionAll: () => void;
  onAsignar: () => void;
}

export interface ImportantFactsDeleteModel {
  open: boolean;
  onClose: () => void;
  deleting: boolean;
  onConfirmDelete: () => void;
}

export interface ImportantFactsReviewModel {
  openApproveModal: boolean;
  openObserveModal: boolean;
  approving: boolean;
  observing: boolean;
  observeComment: string;
  observeRecord?: IImportantFactsRowDisplay;
  onCloseApproveModal: () => void;
  onCloseObserveModal: () => void;
  onConfirmApprove: () => void;
  onConfirmObserve: () => void;
  onObserveCommentChange: (value: string) => void;
}

export interface ImportantFactsScreenModel {
  viewMode: ImportantFactsViewMode;
  setViewMode: (mode: ImportantFactsViewMode) => void;
  filtersProps: ImportantFactsFiltersModel;
  tableProps: ImportantFactsTableModel;
  detailViewProps: ImportantFactsDetailModel;
  editViewProps: ImportantFactsEditModel;
  modalFsinHDIProps: ImportantFactsSinHdiModel;
  deleteModalProps: ImportantFactsDeleteModel;
  reviewModalsProps: ImportantFactsReviewModel;
}

export type ImportantFactsScreenModelMode = "registry" | "review";

export const useImportantFactsScreenModel = (
  mode: ImportantFactsScreenModelMode = "registry",
): ImportantFactsScreenModel => {
  const canReview = mode === "review";

  const importantFacts = useImportantFacts();
  const [appliedFilters, setAppliedFilters] = useState(importantFacts.form);
  const normalizedStatusFilter = String(appliedFilters.estado ?? "").trim().toUpperCase();
  const isDeletedFilter = normalizedStatusFilter === "E" || normalizedStatusFilter === "ELIMINADO";
  const {
    viewMode,
    setViewMode,
    selectedRecordId,
    setSelectedRecordId,
    selectedRecordEstado,
    setSelectedRecordEstado,
    selectedRecordFecha,
    setSelectedRecordFecha,
    selectedRecordResumen,
    setSelectedRecordResumen,
    selectedRecordObservaciones,
    setSelectedRecordObservaciones,
    selectedRecordIsWithoutHdi,
    setSelectedRecordIsWithoutHdi,
    selectedRecordWithoutHdiFondos,
    setSelectedRecordWithoutHdiFondos,
    resetSelectedRecord,
  } = useImportantFactsViewState();

  const [openModalFsinHDI, setOpenModalFsinHDI] = useState(false);
  const [editSessionKey, setEditSessionKey] = useState(0);
  const [exportingExcel, setExportingExcel] = useState(false);

  const handleExportExcel = async () => {
    if (!importantFacts.hasSearched || importantFacts.data.length === 0) {
      toast.info("Sin datos para descargar");
      return;
    }

    setExportingExcel(true);
    try {
      const response = await exportImportantFactsExcel({
        year: appliedFilters.anio,
        month: appliedFilters.mes,
        status: mapEstadoToExportStatus(appliedFilters.estado) ?? "",
        type: appliedFilters.oferta ?? "",
        codFund: appliedFilters.codFondo ?? "",
      });

      downloadFile(response, "hechos-de-importancia.xlsx");
    } catch (error) {
      toast.error("Error al descargar el archivo");
    } finally {
      setExportingExcel(false);
    }
  };

  const refreshListWithActiveFilters = async () => {
    const nextFilters = {
      ...importantFacts.form,
    };

    await importantFacts.handleSubmit(nextFilters);
  };

  const {
    openDeleteModal,
    deleting,
    openApproveModal,
    approving,
    openObserveModal,
    observing,
    observeComment,
    observeRecord,
    setObserveComment,
    handleFnOpenModal,
    handleEditRecord,
    handleNuevo,
    handleDeleteRecord,
    handleApproveRecord,
    handleQuickApproveRecord,
    handleObserveRecord,
    handleCloseDeleteModal,
    handleCloseApproveModal,
    handleCloseObserveModal,
    handleConfirmDelete,
    handleConfirmApprove,
    handleConfirmObserve,
    handleAsignarMensajesinHDI,
  } = useImportantFactsActions({
    data: importantFacts.data,
    setData: importantFacts.setData,
    optionsFondosSinHDIEdit: importantFacts.optionsFondosSinHDIEdit,
    form: importantFacts.form,
    handleSubmit: importantFacts.handleSubmit,
    handleFsinHDI: importantFacts.handleFsinHDI,
    loadPaginatedFunds: importantFacts.loadPaginatedFunds,
    updateFundsUrlParams: importantFacts.updateFundsUrlParams,
    resetFundsUrlParams: importantFacts.resetFundsUrlParams,
    getRecordFondosForView: importantFacts.getRecordFondosForView,
    getAllFondosForEdit: importantFacts.getAllFondosForEdit,
    getAllFondosWithoutHdiForEdit: importantFacts.getAllFondosWithoutHdiForEdit,
    getRecordFundsListing: importantFacts.getRecordFundsListing,
    isWithoutHdiRecord: importantFacts.isWithoutHdiRecord,
    setOptionsFondosEdit: importantFacts.setOptionsFondosEdit,
    setSelectedRecordId,
    setSelectedRecordEstado,
    setSelectedRecordFecha,
    setSelectedRecordResumen,
    setSelectedRecordObservaciones,
    setSelectedRecordIsWithoutHdi,
    setSelectedRecordWithoutHdiFondos,
    resetSelectedRecord,
    setViewMode,
    setEditSessionKey,
    selectedRecordId,
    selectedObserveRecordId: selectedRecordId,
  });

  const filtersProps: ImportantFactsFiltersModel = {
    form: importantFacts.form,
    setForm: importantFacts.setForm,
    optionsAnio: importantFacts.optionsAnio,
    optionsMes: importantFacts.optionsMes,
    optionsEstados: importantFacts.optionsEstados,
    optionsOferta: importantFacts.optionsOferta,
    optionsFondos: importantFacts.optionsFondos,
    loadingFondos: importantFacts.loadingFondos,
    onSubmit: async (currentForm) => {
      setAppliedFilters(currentForm);
      importantFacts.resetPagination();
      await importantFacts.handleSubmit(currentForm);
    },
    onNuevo: handleNuevo,
    onOfertaChange: importantFacts.handleOfertaChange,
    onExportExcel: handleExportExcel,
    exportingExcel,
  };

  const tableProps: ImportantFactsTableModel = {
    data: importantFacts.data,
    loading: importantFacts.loading,
    page: importantFacts.page,
    rowsPerPage: importantFacts.rowsPerPage,
    onPageChange: importantFacts.setPage,
    onRowsPerPageChange: importantFacts.setRowsPerPage,
    onVer: handleFnOpenModal,
    onEdit: handleEditRecord,
    onDelete: handleDeleteRecord,
    onApprove: handleQuickApproveRecord,
    onObserve: handleObserveRecord,
    canEdit: true,
    canDelete: !isDeletedFilter,
    canApprove: canReview,
    canObserve: canReview,
  };

  const detailViewProps: ImportantFactsDetailModel = {
    fondos: importantFacts.optionsFondosEdit,
    fecha: selectedRecordFecha,
    estado: selectedRecordEstado,
    resumen: selectedRecordResumen,
    observacion: selectedRecordObservaciones,
    onBack: () => {
      setViewMode("list");
      resetSelectedRecord();
      importantFacts.resetPagination();
      importantFacts.resetFundsUrlParams();
      void refreshListWithActiveFilters();
    },
    onEdit: () => selectedRecordId && handleEditRecord(selectedRecordId),
    canApprove: canReview,
    canObserve: canReview,
    onApprove: () => selectedRecordId && handleApproveRecord(selectedRecordId),
    onObserve: () => selectedRecordId && handleObserveRecord(selectedRecordId),
  };

  const editRecordId = typeof selectedRecordId === "number" ? selectedRecordId : Number(selectedRecordId) || 0;
  const isEditingRecord = editRecordId > 0;

  const editViewProps: ImportantFactsEditModel = {
    fondos: importantFacts.optionsFondosEdit,
    loadingFondos: importantFacts.loadingFondosEdit,
    totalElements: importantFacts.fundsTotalElements,
    totalPages: importantFacts.fundsTotalPages,
    urlParams: importantFacts.fundsUrlParams,
    onUrlParamsChange: (data) => {
      const nextPage = data.page ?? importantFacts.fundsUrlParams.page;
      const nextSize = data.size ?? importantFacts.fundsUrlParams.size;

      if (!selectedRecordIsWithoutHdi) {
        importantFacts.updateFundsUrlParams({ page: nextPage, size: nextSize });
        return;
      }

      void (async () => {
        await importantFacts.loadPaginatedFunds(nextPage, nextSize);
        importantFacts.updateFundsUrlParams({ page: nextPage, size: nextSize });
      })();
    },
    editSessionKey,
    idRecord: editRecordId,
    defaultDate: selectedRecordFecha,
    defaultSummary: selectedRecordResumen,
    defaultObservations: selectedRecordObservaciones,
    recordEstado: selectedRecordEstado,
    defaultWithoutHDI: selectedRecordIsWithoutHdi,
    defaultWithoutHdiFondos: selectedRecordWithoutHdiFondos,
    title: isEditingRecord ? "Editar hecho de importancia" : "Nuevo hecho de importancia",
    description: isEditingRecord
      ? "Actualiza los datos del hecho de importancia."
      : "Completa los datos para registrar un nuevo hecho de importancia.",
    submitLabel: isEditingRecord ? "Guardar cambios" : undefined,
    onBack: async () => {
      setViewMode("list");
      resetSelectedRecord();
      importantFacts.resetPagination();
      importantFacts.resetFundsUrlParams();
      await refreshListWithActiveFilters();
    },
    onSave: async (result) => {
      setSelectedRecordResumen(result.summary);
      setSelectedRecordFecha(result.date);
      setViewMode("list");
      resetSelectedRecord();
      importantFacts.resetPagination();
      importantFacts.resetFundsUrlParams();
      await refreshListWithActiveFilters();
      toast.success("Hecho de importancia actualizado correctamente");
    },
  };

  const modalFsinHDIProps: ImportantFactsSinHdiModel = {
    open: openModalFsinHDI,
    onClose: () => {
      importantFacts.setPageFsinHDI(0);
      importantFacts.setRowsPerPageFsinHDI(5);
      setOpenModalFsinHDI(false);
    },
    data: importantFacts.optionsFondosSinHDIEdit,
    page: importantFacts.pageFsinHDI,
    rowsPerPage: importantFacts.rowsPerPageFsinHDI,
    onPageChange: importantFacts.setPageFsinHDI,
    onRowsPerPageChange: importantFacts.setRowsPerPageFsinHDI,
    onToggleSelection: importantFacts.changeFondoSinHDISelection,
    onToggleSelectionAll: importantFacts.changeFondoSinHDISelectionAll,
    onAsignar: handleAsignarMensajesinHDI,
  };

  return {
    viewMode,
    setViewMode,
    filtersProps,
    tableProps,
    detailViewProps,
    editViewProps,
    modalFsinHDIProps,
    deleteModalProps: {
      open: openDeleteModal,
      onClose: handleCloseDeleteModal,
      deleting,
      onConfirmDelete: handleConfirmDelete,
    },
    reviewModalsProps: {
      openApproveModal,
      openObserveModal,
      approving,
      observing,
      observeComment,
      observeRecord,
      onCloseApproveModal: handleCloseApproveModal,
      onCloseObserveModal: handleCloseObserveModal,
      onConfirmApprove: handleConfirmApprove,
      onConfirmObserve: handleConfirmObserve,
      onObserveCommentChange: setObserveComment,
    },
  };
};
