import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { ButtonCloseModal } from "@ui/Atoms/ButtonCloseModal/ButtonCloseModal";
import { CircleCheckGreenIcon, MessageTextIcon, ProfileCircleIcon } from "@global/icons";
import { formatDateOnlyDDMMYYYY } from "@global/utils/formatDate";
import { useApprovalModalState } from "../store/useApprovalModalState";
import { useGetPendingEliminacion } from "../hooks/useGetPendingEliminacion";
import { useResolveApproval } from "../hooks/useResolveApproval";
import { useApprovalPermissions } from "../hooks/useApprovalPermissions";
import { RejectReasonModal } from "./RejectReasonModal";
import { HistorialComentariosModal } from "./HistorialComentariosModal";
import { getRelatedHistory } from "../../related-management/services/related-management.service";
import { IParentescoRefDisplay } from "../interfaces/approval-management.interface";

const Field = ({ label, value, wrap = false }: { label: string; value: string | null | undefined; wrap?: boolean }) => (
  <div className={wrap ? "col-span-3" : undefined}>
    <div className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">{label}</div>
    {wrap ? (
      <div className="text-sm text-black mt-0.5 whitespace-normal break-words">{value?.trim() || "-"}</div>
    ) : (
      <div className="text-sm text-black mt-0.5 truncate" title={value}>{value?.trim() || "-"}</div>
    )}
  </div>
);

const ChipListField = ({ label, values }: { label: string; values: string[] | null | undefined }) => (
  <div className="col-span-3">
    <div className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">{label}</div>
    {values && values.length > 0 ? (
      <div className="flex flex-wrap gap-1.5 mt-1">
        {values.map((empresa) => (
          <span
            key={empresa}
            className="inline-flex items-center px-2 py-0.5 rounded-full bg-blue-50 text-blue-500 text-xs font-medium border border-blue-100"
          >
            {empresa.trim()}
          </span>
        ))}
      </div>
    ) : (
      <div className="text-sm text-black mt-0.5">-</div>
    )}
  </div>
);

const ParentescoLabelField = ({ hasFamilyLinkage }: { hasFamilyLinkage: boolean }) => (
  <div>
    <div className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">Vinculación Origen</div>
    <div className="text-sm text-black mt-0.5">{hasFamilyLinkage ? "Sí" : "No"}</div>
  </div>
);

const ParentescoChipsRow = ({ hasFamilyLinkage, refs }: { hasFamilyLinkage: boolean; refs: IParentescoRefDisplay[] }) => {
  if (!hasFamilyLinkage || refs.length === 0) return null;
  return (
    <div className="col-span-3 flex flex-wrap gap-1.5">
      {refs.map((ref, idx) => (
        <span
          key={idx}
          className="inline-flex items-center px-2 py-0.5 rounded-full bg-gray-100 text-gray-700 text-xs font-medium border border-gray-200"
        >
          {ref.tipoDocumento} {ref.numeroDocumento}
          {ref.nombreAsociado ? ` — ${ref.nombreAsociado}` : ""}
        </span>
      ))}
    </div>
  );
};

const dashNum = (value: number | null | undefined, suffix = "") =>
  value === null || value === undefined ? "-" : `${value}${suffix}`;

export const EliminacionDetailModal = () => {
  const eliminacionId = useApprovalModalState((state) => state.eliminacionId);
  const closeEliminacion = useApprovalModalState((state) => state.closeEliminacion);
  const { pendingList } = useGetPendingEliminacion();
  const { usuario } = useApprovalPermissions();
  const [showReject, setShowReject] = useState(false);
  const [showHistorial, setShowHistorial] = useState(false);

  // Bug corregido: al resolver (aprobar/rechazar), el modal parecía cerrarse
  // porque la fila desaparece de pendingList -- pero eliminacionId nunca se
  // limpiaba en el store. Si ese mismo IDPVINC01 volvía a aparecer en la
  // lista más tarde (ej. tras un reintento desde Rechazados), el modal se
  // reabría solo apenas se remontaba este componente, mostrando la solicitud
  // vieja ya resuelta. closeEliminacion() reinicia el estado de verdad.
  const { resolve, isPending } = useResolveApproval(() => {
    setShowReject(false);
    closeEliminacion();
  });

  const { data: historialData } = useQuery({
    queryKey: ["related-history", eliminacionId],
    queryFn: () => getRelatedHistory(eliminacionId as number),
    enabled: !!eliminacionId,
  });

  if (!eliminacionId) return null;

  const row = pendingList.find((item) => item.id === eliminacionId);
  if (!row) return null;

  // Último comentario del solicitante (solicitud inicial o reintento) --
  // el historial viene ordenado por VERSION ASC, así que el último con
  // motivo no vacío es el más reciente.
  const comentariosSolicitante = (historialData?.data ?? []).filter(
    (item) => (item.tipoEvento === "ELIMINACION" || item.tipoEvento === "REENVIADO") && item.motivo?.trim()
  );
  const ultimoComentario = comentariosSolicitante[comentariosSolicitante.length - 1];

  const handleAprobar = () => {
    resolve({ ids: [eliminacionId], accion: "APROBAR", usuario });
  };

  return (
    <>
      <CustomModal open={!!eliminacionId} onClose={closeEliminacion} width="900px" hideCloseButton>
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ProfileCircleIcon sx={{ fontSize: "26px", color: "#1164E7" }} />
              <h3 className="text-lg font-semibold text-blue-400">Solicitud de Eliminación</h3>
            </div>
            <ButtonCloseModal onClose={closeEliminacion} className="static" />
          </div>

          <div className="border border-gray-200 rounded-lg p-3">
            <div className="grid grid-cols-3 gap-3">
              <Field label="Empresa" value={row.company} />
              <Field label="Tipo de vinculación" value={row.linkageType} />
              <Field label="Subtipo vinculación" value={row.linkageSubtype} />
              <Field label="Tipo de documento" value={row.documentType} />
              <Field label="Tipo de persona" value={row.personType} />
              <Field label="N° Documento" value={row.documentNumber} />
              <Field label="Nombre / Razón Social" value={row.name} />
              <Field label="País" value={row.country} />
              <Field label="Relación" value={row.relation} />
              <Field label="Cargo" value={row.position} />
              <Field label="% Participación" value={dashNum(row.ownershipPercentage, "%")} />
              <Field label="Estado" value={row.status === "A" ? "Activo" : row.status === "I" ? "Inactivo" : row.status} />
              <Field label="Fecha inicio" value={row.startDate} />
              <Field label="Fecha fin" value={row.endDate} />
              <Field label="¿Financiamiento?" value={row.isFinanced ? "Sí" : "No"} />
              {row.isFinanced && <Field label="Moneda" value={row.financingCurrency} />}
              {row.isFinanced && <Field label="Importe financiamiento" value={dashNum(row.financingAmount)} />}
              <ChipListField label="Empresas vinculadas" values={row.linkedCompanies} />
              <Field label="Empresa donde labora" value={row.workingCompany} wrap />
              <ParentescoLabelField hasFamilyLinkage={row.familyLinkage} />
              <Field label="Criterio de vinculación" value={row.linkageCriteria} />
              <ParentescoChipsRow hasFamilyLinkage={row.familyLinkage} refs={row.familyLinkageRefs} />
            </div>
          </div>

          <div className="flex items-center justify-between border-l-4 border-red-300 bg-red-50/40 rounded-r-lg px-3 py-2 text-sm">
            <span className="text-black">
              <span className="text-gray-400">Solicitado por: </span>
              <span className="font-medium">{row.requestedBy?.trim() || "-"}</span>
            </span>
            <span className="text-black">
              <span className="text-gray-400">Fecha de solicitud: </span>
              <span className="font-medium">{formatDateOnlyDDMMYYYY(row.requestDate)}</span>
            </span>
          </div>

          {ultimoComentario && (
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wide text-gray-400 mb-1">
                Comentario del solicitante
              </div>
              <div className="bg-blue-50 border border-blue-100 rounded-md p-3 text-sm text-black whitespace-pre-wrap">
                {ultimoComentario.motivo}
              </div>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setShowHistorial(true)}
              className="inline-flex items-center gap-1.5 text-sm text-blue-400 hover:underline cursor-pointer"
            >
              <MessageTextIcon />
              Ver historial de comentarios
            </button>
          </div>

          <div className="flex justify-end gap-3 pt-1">
            <CustomButton
              type="button"
              variant="outline"
              className="!border-red-400 !text-red-400"
              onClick={() => setShowReject(true)}
              disabled={isPending}
            >
              Rechazar eliminación
            </CustomButton>
            <CustomButton
              type="button"
              className="inline-flex items-center gap-2"
              onClick={handleAprobar}
              disabled={isPending}
            >
              <CircleCheckGreenIcon sx={{ fontSize: "18px" }} />
              Aprobar eliminación
            </CustomButton>
          </div>
        </div>
      </CustomModal>

      <RejectReasonModal
        open={showReject}
        count={1}
        isPending={isPending}
        onClose={() => setShowReject(false)}
        onConfirm={(motivo) => resolve({ ids: [eliminacionId], accion: "RECHAZAR", usuario, motivo })}
      />

      <HistorialComentariosModal
        open={showHistorial}
        idVinculacion={eliminacionId}
        onClose={() => setShowHistorial(false)}
      />
    </>
  );
};
