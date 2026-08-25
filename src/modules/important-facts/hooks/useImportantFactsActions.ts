import { useMemo, useState } from "react";
import { toast } from "react-toastify";
import { useLoaderStore } from "@global/store/loader/useLoader";
import {
  assignMessageWithoutHdiToFondoView,
  deleteImportantFact,
  saveImportantFacts,
} from "../services/important-facts.service";
import { IFondoItem, IImportantFactsRowDisplay } from "../interfaces/important-facts.interface";
import { ImportantFactsViewMode } from "./useImportantFactsViewState";
import { useApproveImportantFact } from "./useApproveImportantFact";

interface UseImportantFactsActionsParams {
  data: IImportantFactsRowDisplay[];
  setData: React.Dispatch<React.SetStateAction<IImportantFactsRowDisplay[]>>;
  optionsFondosSinHDIEdit: { codigoFondo: string; selected: boolean }[];
  form: { anio: string; mes: string };
  handleSubmit: () => Promise<void>;
  handleFsinHDI: () => Promise<boolean>;
  loadPaginatedFunds: (page: number, size: number) => Promise<void>;
  updateFundsUrlParams: (data: Partial<{ page: number; size: number }>) => void;
  resetFundsUrlParams: () => void;
  getRecordFondosForView: (idRegistro: number | string, record?: IImportantFactsRowDisplay) => Promise<IFondoItem[]>;
  getAllFondosForEdit: (selectedFondos: IFondoItem[], pageSize?: number) => Promise<IFondoItem[]>;
  getAllFondosWithoutHdiForEdit: (selectedFondos: IFondoItem[], period: string) => Promise<IFondoItem[]>;
  getRecordFundsListing: (id: number, record?: IImportantFactsRowDisplay) => Promise<string>;
  isWithoutHdiRecord: (record?: IImportantFactsRowDisplay) => boolean;

  setOptionsFondosEdit: React.Dispatch<React.SetStateAction<IFondoItem[]>>;
  setSelectedRecordId: (value: number | string | null) => void;
  setSelectedRecordEstado: (value: string) => void;
  setSelectedRecordFecha: (value: string) => void;
  setSelectedRecordResumen: (value: string) => void;
  setSelectedRecordObservaciones: (value: string) => void;
  setSelectedRecordIsWithoutHdi: (value: boolean) => void;
  setSelectedRecordWithoutHdiFondos: (value: IFondoItem[]) => void;
  resetSelectedRecord: () => void;
  setViewMode: (mode: ImportantFactsViewMode) => void;
  setEditSessionKey: React.Dispatch<React.SetStateAction<number>>;

  selectedRecordId: number | string | null;
  selectedObserveRecordId: number | string | null;
}

export const useImportantFactsActions = ({
  data,
  setData,
  optionsFondosSinHDIEdit,
  form,
  handleSubmit,
  handleFsinHDI,
  loadPaginatedFunds,
  updateFundsUrlParams,
  resetFundsUrlParams,
  getRecordFondosForView,
  getAllFondosForEdit,
  getAllFondosWithoutHdiForEdit,
  getRecordFundsListing,
  isWithoutHdiRecord,
  setOptionsFondosEdit,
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
  selectedObserveRecordId,
}: UseImportantFactsActionsParams) => {
  const setLoader = useLoaderStore((state) => state.setLoader);
  const { approveImportantFact: approveImportantFactMutation } = useApproveImportantFact();
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [selectedDeleteRecordId, setSelectedDeleteRecordId] = useState<number | string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const [openApproveModal, setOpenApproveModal] = useState(false);
  const [selectedApproveRecordId, setSelectedApproveRecordId] = useState<number | string | null>(null);
  const [approving, setApproving] = useState(false);

  const [openObserveModal, setOpenObserveModal] = useState(false);
  const [observeComment, setObserveComment] = useState("");
  const [observing, setObserving] = useState(false);

  const [openModalFsinHDI, setOpenModalFsinHDI] = useState(false);

  const getSelectedRecordData = (id: number | string | null) =>
    data.find((item) => String(item.id) === String(id));

  const observeRecord = useMemo(
    () => getSelectedRecordData(selectedObserveRecordId),
    [selectedObserveRecordId, data],
  );

  const updateRecordStatus = (id: number | string, estado: string) => {
    setData((current) =>
      current.map((item) =>
        String(item.id) === String(id)
          ? {
              ...item,
              estado,
            }
          : item,
      ),
    );
  };

  const handleFnOpenModal = async (idRegistro: number | string) => {
    const recordData = data.find((item) => String(item.id) === String(idRegistro));
    const mappedData = await getRecordFondosForView(idRegistro, recordData);

    setSelectedRecordEstado(recordData?.estado ?? "");
    setSelectedRecordFecha(recordData?.fechaHecho ?? "");
    setSelectedRecordResumen(recordData?.primerResumen ?? "");
    setSelectedRecordObservaciones(recordData?.observaciones ?? "");
    setSelectedRecordId(idRegistro);
    setOptionsFondosEdit(mappedData);
    setViewMode("view");
  };

  const handleEditRecord = async (id: number | string) => {
    setEditSessionKey((current) => current + 1);
    setOptionsFondosEdit([]);
    const dataItem = data.find((item) => String(item.id) === String(id));
    const withoutHdiRecord = isWithoutHdiRecord(dataItem);
    const mappedData = await getRecordFondosForView(id, dataItem);
    resetFundsUrlParams();

    if (dataItem) {
      setSelectedRecordEstado(dataItem.estado ?? "");
      setSelectedRecordFecha(dataItem.fechaHecho ?? "");
      setSelectedRecordResumen(dataItem.primerResumen ?? "");
      setSelectedRecordObservaciones(dataItem.observaciones ?? "");
    }

    const period = dataItem?.fechaHecho ? dataItem.fechaHecho.slice(0, 7).replace("-", "") : `${form.anio}${form.mes.padStart(2, "0")}`;
    const fondosData = withoutHdiRecord
      ? mappedData
      : await getAllFondosForEdit(mappedData, 10);

    setSelectedRecordId(id);
    setSelectedRecordIsWithoutHdi(withoutHdiRecord);
    setSelectedRecordWithoutHdiFondos(withoutHdiRecord ? fondosData : []);

    if (withoutHdiRecord) {
      setOptionsFondosEdit(fondosData);
    } else {
      const selectedCodes = new Set(mappedData.map((item) => String(item.codigo)));

      const normalizedFondosData = fondosData.map((item) => ({
        ...item,
        selected: selectedCodes.has(String(item.codigo)),
      }));

      const selectedFirst = normalizedFondosData
        .filter((item) => item.selected)
        .sort((a, b) => String(a.codigo).localeCompare(String(b.codigo)));
      const unselected = normalizedFondosData
        .filter((item) => !item.selected)
        .sort((a, b) => String(a.codigo).localeCompare(String(b.codigo)));

      setOptionsFondosEdit([...selectedFirst, ...unselected]);
    }

    setViewMode("edit");
  };

  const handleNuevo = async () => {
    setEditSessionKey((current) => current + 1);
    resetSelectedRecord();
    setOptionsFondosEdit([]);
    setViewMode("edit");

    resetFundsUrlParams();
    const fondos = await getAllFondosForEdit([], 10);
    setOptionsFondosEdit(fondos);
    updateFundsUrlParams({ page: 1, size: 10 });
  };

  const handleDeleteRecord = (id: number | string) => {
    setSelectedDeleteRecordId(id);
    setOpenDeleteModal(true);
  };

  const handleApproveRecord = (id: number | string) => {
    setSelectedApproveRecordId(id);
    setOpenApproveModal(true);
  };

  const handleQuickApproveRecord = async (id: number | string) => {
    setSelectedApproveRecordId(id);
    setApproving(true);
    setLoader(true);
    try {
      await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

      const response = await approveImportantFactMutation({ idRecord: Number(id), auditUser: "usuario.audit" });

      if (response?.status === "SUCCESS") {
        toast.success(response.message || "Hecho de importancia aprobado correctamente");
        updateRecordStatus(id, "APROBADO");
        await handleSubmit();
        if (String(selectedRecordId) === String(id)) {
          setSelectedRecordEstado("APROBADO");
        }
      } else {
        toast.error(response?.message || "Error al aprobar el hecho de importancia");
      }
    } finally {
      setApproving(false);
      setLoader(false);
      setSelectedApproveRecordId(null);
    }
  };

  const handleObserveRecord = (id: number | string) => {
    setSelectedRecordId(id);
    setObserveComment("");
    setOpenObserveModal(true);
  };

  const handleCloseDeleteModal = () => {
    if (deleting) return;
    setOpenDeleteModal(false);
    setSelectedDeleteRecordId(null);
  };

  const handleCloseApproveModal = () => {
    if (approving) return;
    setOpenApproveModal(false);
    setSelectedApproveRecordId(null);
  };

  const handleCloseObserveModal = () => {
    if (observing) return;
    setOpenObserveModal(false);
    setObserveComment("");
  };

  const handleConfirmDelete = async () => {
    const idRecord = Number(selectedDeleteRecordId);
    if (!selectedDeleteRecordId || Number.isNaN(idRecord)) return;

    setDeleting(true);
    setLoader(true);
    try {
      await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

      const response = await deleteImportantFact({ idRecord, auditUser: "usuario.audit" });

      if (response?.status === "SUCCESS") {
        setOpenDeleteModal(false);
        setSelectedDeleteRecordId(null);
        toast.success(response.message || "Se eliminó el registro correctamente");
        await handleSubmit();
      } else {
        toast.error(response?.message || "Error al eliminar el hecho de importancia");
      }
    } finally {
      setDeleting(false);
      setLoader(false);
    }
  };

  const handleConfirmApprove = async () => {
    const idRecord = Number(selectedApproveRecordId);
    if (!selectedApproveRecordId || Number.isNaN(idRecord)) return;

    setApproving(true);
    try {
      const response = await approveImportantFactMutation({ idRecord, auditUser: "usuario.audit" });

      if (response?.status === "SUCCESS") {
        setOpenApproveModal(false);
        setSelectedApproveRecordId(null);
        toast.success(response.message || "Hecho de importancia aprobado correctamente");
        await handleSubmit();
        updateRecordStatus(idRecord, "APROBADO");
        if (String(selectedRecordId) === String(idRecord)) {
          setSelectedRecordEstado("APROBADO");
        }
      } else {
        toast.error(response?.message || "Error al aprobar el hecho de importancia");
      }
    } finally {
      setApproving(false);
    }
  };

  const handleConfirmObserve = async () => {
    const idRecord = Number(selectedRecordId);
    const record = getSelectedRecordData(selectedRecordId);
    const comment = observeComment.trim();

    if (!selectedRecordId || Number.isNaN(idRecord) || !record || !comment) return;

    setObserving(true);
    try {
      const fundsListing = await getRecordFundsListing(idRecord, record);

      if (!fundsListing) {
        toast.error("No se encontraron fondos asociados al registro");
        return;
      }

      const response = await saveImportantFacts({
        idRecord,
        idRegistro: idRecord,
        date: record.fechaHecho || new Date().toISOString().split("T")[0],
        fecha: record.fechaHecho || new Date().toISOString().split("T")[0],
        summary: record.primerResumen,
        resumen: record.primerResumen,
        observations: comment,
        observaciones: comment,
        fundsListing,
        listadoFondos: fundsListing,
        auditUser: "usuario.audit",
        usuarioAudit: "usuario.audit",
        opt: "J",
        publicationStatus: "O",
        status: "O",
      });

      if (response?.status === "SUCCESS") {
        setOpenObserveModal(false);
        setObserveComment("");
        toast.success(response.message || "Hecho de importancia observado correctamente");
        await handleSubmit();
        updateRecordStatus(idRecord, "OBSERVADO");
        if (String(selectedRecordId) === String(idRecord)) {
          setSelectedRecordEstado("OBSERVADO");
          setSelectedRecordObservaciones(comment);
        }
      } else {
        toast.error(response?.message || "Error al observar el hecho de importancia");
      }
    } finally {
      setObserving(false);
    }
  };

  const handleOpenSinHdiModal = async () => {
    const ok = await handleFsinHDI();
    if (ok) setOpenModalFsinHDI(true);
  };

  const handleAsignarMensajesinHDI = async () => {
    const fondos = optionsFondosSinHDIEdit.filter((item) => item.selected).map((item) => item.codigoFondo);
    const periodo = `${form.anio}${String(form.mes).padStart(2, "0")}`;

    await assignMessageWithoutHdiToFondoView({ fondos, period: periodo });
    await handleSubmit();
    setOpenModalFsinHDI(false);
  };

  return {
    openDeleteModal,
    deleting,
    openApproveModal,
    approving,
    openObserveModal,
    observing,
    observeComment,
    openModalFsinHDI,
    observeRecord,

    setObserveComment,
    setOpenModalFsinHDI,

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

    handleOpenSinHdiModal,
    handleAsignarMensajesinHDI,
  };
};
