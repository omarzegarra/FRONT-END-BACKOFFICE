import { useState } from "react";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CancelCircleIcon, PencilEditIcon, TrashIcon } from "@global/icons";
import { Tooltip } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { formatDateTimeDDMMYYYYHHmm } from "@global/utils/formatDate";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useModalRelatedState } from "../store/useModalRelatedState";
import { IRejectedFormat } from "../interfaces/related-management.interface";
import { deleteRelated, discardEliminationRelated } from "../services/related-management.service";
import { RetryEliminationModal } from "./RetryEliminationModal";
import { DiscardEliminationModal } from "./DiscardEliminationModal";

interface Props {
  dataTable: IRejectedFormat;
  puedeEditar: boolean;
}

const dash = (value: string | number | null | undefined) =>
  value === null || value === undefined || value === "" ? "-" : String(value);

export const RejectedRows = ({ dataTable, puedeEditar }: Props) => {
  const [confirmAction, setConfirmAction] = useState<"reintentar" | "descartar" | null>(null);
  const openModal = useModalRelatedState((state) => state.openModal);
  const userCode = useAuthStore((state) => state.user);
  const queryClient = useQueryClient();
  const esEliminacion = dataTable.rejectionType === "ELIMINACION";
  const motivo = dataTable.rejectionReason?.trim() || "";

  // Reintentar una eliminación rechazada reusa el mismo endpoint que el
  // botón "Eliminar" de Registros -- ahora exige un comentario del
  // solicitante, que queda guardado junto al motivo de rechazo en el
  // historial (ver SP_VINC_SOLICITAR_ELIMINACION).
  const { mutate: reintentar, isPending: isReintentando } = useMutation({
    mutationFn: (comentario: string) => deleteRelated(dataTable.id, userCode, comentario),
    onSuccess: (data) => {
      setConfirmAction(null);
      if (data.status === "ERROR") {
        toast.error(data.message);
        return;
      }
      queryClient.invalidateQueries({ queryKey: ["rejected-list"] });
      // Fuerza el refresh de la pestaña "Aprobación de Eliminación" -- antes
      // solo se veía actualizada por timing/cache de react-query, no porque
      // estuviera invalidada de verdad al reintentar.
      queryClient.invalidateQueries({ queryKey: ["approval-pending-eliminacion"] });
      toast.success("Solicitud de eliminación reenviada a aprobación");
    },
    onError: () => {
      setConfirmAction(null);
      toast.error("Error al reintentar la eliminación");
    },
  });

  // Descartar: el maker ya no quiere eliminarlo -- vuelve a Activo directo,
  // sin pasar por pendiente otra vez. Distinto de "reintentar".
  const { mutate: descartar, isPending: isDescartando } = useMutation({
    mutationFn: () => discardEliminationRelated(dataTable.id, userCode),
    onSuccess: (data) => {
      setConfirmAction(null);
      if (data.status === "ERROR") {
        toast.error(data.message);
        return;
      }
      queryClient.invalidateQueries({ queryKey: ["rejected-list"] });
      queryClient.invalidateQueries({ queryKey: ["related-list"] });
      toast.success("Eliminación descartada, el vinculado vuelve a estar activo");
    },
    onError: () => {
      setConfirmAction(null);
      toast.error("Error al descartar la eliminación");
    },
  });

  return (
    <>
      <CustomTableCell width="130px" align="center">
        <span
          className={`px-3 py-1 rounded-md text-xs font-medium text-white inline-block ${
            esEliminacion ? "bg-red-500" : "bg-amber-500"
          }`}
        >
          {esEliminacion ? "Eliminación" : "Edición"}
        </span>
      </CustomTableCell>
      <CustomTableCell width="175px" align="center">
        {dash(dataTable.company)}
      </CustomTableCell>
      <CustomTableCell width="175px" align="center">
        {dash(dataTable.documentNumber)}
      </CustomTableCell>
      <CustomTableCell width="200px" align="center">
        {dash(dataTable.name)}
      </CustomTableCell>
      <CustomTableCell width="175px" align="center">
        {dash(dataTable.position)}
      </CustomTableCell>
      <CustomTableCell width="150px" align="center">
        {dash(dataTable.rejectedBy)}
      </CustomTableCell>
      <CustomTableCell width="170px" align="center">
        {formatDateTimeDDMMYYYYHHmm(dataTable.rejectionDate)}
      </CustomTableCell>
      <CustomTableCell width="150px" align="center">
        {dash(dataTable.requestedBy)}
      </CustomTableCell>
      <CustomTableCell width="120px" align="center">
        {dataTable.rejectionCount ?? 0}
      </CustomTableCell>

      {puedeEditar && (
        <CustomTableCell width="120px" align="center">
          {esEliminacion ? (
            <div className="flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => setConfirmAction("descartar")}
                disabled={isReintentando || isDescartando}
                className="cursor-pointer text-gray-500 disabled:opacity-50"
              >
                <Tooltip title="Descartar (volver a Activo)" placement="top" arrow>
                  <span>
                    <CancelCircleIcon />
                  </span>
                </Tooltip>
              </button>
              <button
                type="button"
                onClick={() => setConfirmAction("reintentar")}
                disabled={isReintentando || isDescartando}
                className="cursor-pointer text-red-400 disabled:opacity-50"
              >
                <Tooltip title="Reintentar eliminación" placement="top" arrow>
                  <span>
                    <TrashIcon />
                  </span>
                </Tooltip>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => openModal({ id: dataTable.id })}
              className="cursor-pointer text-blue-200"
            >
              <Tooltip title="Corregir y reenviar a aprobación" placement="top" arrow>
                <span>
                  <PencilEditIcon />
                </span>
              </Tooltip>
            </button>
          )}
        </CustomTableCell>
      )}

      <RetryEliminationModal
        open={confirmAction === "reintentar"}
        idVinculacion={dataTable.id}
        name={dataTable.name}
        documentNumber={dataTable.documentNumber}
        motivoRechazo={motivo}
        isPending={isReintentando}
        onClose={() => setConfirmAction(null)}
        onConfirm={(comentario) => reintentar(comentario)}
      />

      <DiscardEliminationModal
        open={confirmAction === "descartar"}
        name={dataTable.name}
        documentNumber={dataTable.documentNumber}
        motivoRechazo={motivo}
        isPending={isDescartando}
        onClose={() => setConfirmAction(null)}
        onConfirm={() => descartar()}
      />
    </>
  );
};
