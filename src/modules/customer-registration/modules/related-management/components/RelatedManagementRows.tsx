import { useState } from "react";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { PencilEditIcon, TrashIcon } from "@global/icons";
import { Tooltip } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { CustomModalConfirmation } from "@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation";
import { useModalRelatedState } from "../store/useModalRelatedState";
import { IRelatedFormat } from "../interfaces/related-management.interface";
import { deleteRelated } from "../services/related-management.service";
import { useAuthStore } from "@global/store/auth/useAuthStore";

interface Props {
  dataTable: IRelatedFormat;
  puedeEditar: boolean;
  puedeEliminar: boolean;
}

const dash = (value: string | null | undefined) => value?.trim() || "-";

export const RelatedManagementRows = ({ dataTable, puedeEditar, puedeEliminar }: Props) => {
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const openModal = useModalRelatedState((state) => state.openModal);
  const userCode = useAuthStore((state) => state.user);
  const queryClient = useQueryClient();

  const { mutate: eliminar, isPending: isDeleting } = useMutation({
    mutationFn: () => deleteRelated(dataTable.id, userCode),
    onSuccess: (data) => {
      setIsConfirmOpen(false);
      if (data.status === "ERROR") {
        toast.error(data.message);
        return;
      }
      queryClient.invalidateQueries({ queryKey: ["related-list"] });
      toast.success("Solicitud de eliminación enviada a aprobación");
    },
    onError: () => {
      setIsConfirmOpen(false);
      toast.error("Error al solicitar la eliminación del vinculado");
    },
  });

  return (
    <>
      <CustomTableCell width="175px" align="center">
        {dash(dataTable.company)}
      </CustomTableCell>
      <CustomTableCell width="175px" align="center">
        {dash(dataTable.workingCompany)}
      </CustomTableCell>
      <CustomTableCell width="175px" align="center">
        {dash(dataTable.affiliationType)}
      </CustomTableCell>
      <CustomTableCell width="175px" align="center">
        {dash(dataTable.linkageSubtype)}
      </CustomTableCell>
      <CustomTableCell width="175px" align="center">
        {dash(dataTable.relation)}
      </CustomTableCell>
      <CustomTableCell width="175px" align="center">
        {dash(dataTable.position)}
      </CustomTableCell>
      <CustomTableCell width="175px" align="center">
        {dash(dataTable.name)}
      </CustomTableCell>
      <CustomTableCell width="175px" align="center">
        {dash(dataTable.personType)}
      </CustomTableCell>
      <CustomTableCell width="175px" align="center">
        {dash(dataTable.documentNumber)}
      </CustomTableCell>
      <CustomTableCell width="175px" align="center">
        <span
          className={`
            px-4 py-1.5
            rounded-md
            text-sm font-medium
            text-white
            inline-block
            ${dataTable.status === "A" ? "bg-green-500" : "bg-red-500"}
          `}
        >
          {dataTable.status === "A" ? "Activo" : "Inactivo"}
        </span>
      </CustomTableCell>

      {(puedeEditar || puedeEliminar) && (
        <CustomTableCell width="200px" align="center">
          <div className="flex items-center justify-center gap-8">
            {puedeEditar && (
              <button
                type="button"
                onClick={() => openModal(dataTable)}
                className="cursor-pointer text-blue-200"
              >
                <Tooltip title="Editar" placement="top" arrow>
                  <span>
                    <PencilEditIcon />
                  </span>
                </Tooltip>
              </button>
            )}
            {puedeEliminar && (
              <button
                type="button"
                onClick={() => setIsConfirmOpen(true)}
                disabled={isDeleting}
                className="cursor-pointer text-red-400 disabled:opacity-50"
              >
                <Tooltip title="Eliminar" placement="top" arrow>
                  <span>
                    <TrashIcon />
                  </span>
                </Tooltip>
              </button>
            )}
          </div>
        </CustomTableCell>
      )}

      <CustomModalConfirmation
        open={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={() => eliminar()}
        title="Eliminar vinculado"
        content={`Estás a punto de solicitar la eliminación de ${dataTable.name} (${dataTable.documentNumber}).`}
        question="Esta acción no elimina el registro de inmediato: quedará pendiente en Gestión de Aprobación hasta que se apruebe."
        labelPrimary="Confirmar"
        labelSecundary="Cancelar"
      />
    </>
  );
};
