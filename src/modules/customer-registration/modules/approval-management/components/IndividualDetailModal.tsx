import { useState } from "react";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { ButtonCloseModal } from "@ui/Atoms/ButtonCloseModal/ButtonCloseModal";
import { CircleCheckGreenIcon, ProfileCircleIcon } from "@global/icons";
import { formatDateOnlyDDMMYYYY } from "@global/utils/formatDate";
import { useApprovalModalState } from "../store/useApprovalModalState";
import { useGetPendingIndividual } from "../hooks/useGetPendingIndividual";
import { useResolveApproval } from "../hooks/useResolveApproval";
import { useApprovalPermissions } from "../hooks/useApprovalPermissions";
import { RejectReasonModal } from "./RejectReasonModal";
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

export const IndividualDetailModal = () => {
  const individualId = useApprovalModalState((state) => state.individualId);
  const closeIndividual = useApprovalModalState((state) => state.closeIndividual);
  const { pendingList } = useGetPendingIndividual();
  const { usuario } = useApprovalPermissions();
  const [showReject, setShowReject] = useState(false);

  // Bug corregido (mismo que EliminacionDetailModal): individualId nunca se
  // limpiaba tras resolver, solo se "veía" cerrado porque la fila desaparecía
  // de pendingList. Si el mismo IDPVINC01 volvía a esta lista más tarde (ej.
  // tras corregir un rechazo y reenviar), el modal se reabría solo con la
  // solicitud vieja ya resuelta.
  const { resolve, isPending } = useResolveApproval(() => {
    setShowReject(false);
    closeIndividual();
  });

  if (!individualId) return null;

  const row = pendingList.find((item) => item.id === individualId);
  if (!row) return null;

  const handleAprobar = () => {
    resolve({ ids: [individualId], accion: "APROBAR", usuario });
  };

  return (
    <>
      <CustomModal open={!!individualId} onClose={closeIndividual} width="900px" hideCloseButton>
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ProfileCircleIcon sx={{ fontSize: "26px", color: "#1164E7" }} />
              <h3 className="text-lg font-semibold text-blue-400">Solicitud de Registro Individual</h3>
            </div>
            <ButtonCloseModal onClose={closeIndividual} className="static" />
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

          <div className="flex items-center justify-between border-l-4 border-blue-300 bg-blue-50/40 rounded-r-lg px-3 py-2 text-sm">
            <span className="text-black">
              <span className="text-gray-400">Solicitado por: </span>
              <span className="font-medium">{row.requestedBy?.trim() || "-"}</span>
            </span>
            <span className="text-black">
              <span className="text-gray-400">Fecha de solicitud: </span>
              <span className="font-medium">{formatDateOnlyDDMMYYYY(row.requestDate)}</span>
            </span>
          </div>

          <div className="flex justify-end gap-3 pt-1">
            <CustomButton
              type="button"
              variant="outline"
              className="!border-red-400 !text-red-400"
              onClick={() => setShowReject(true)}
              disabled={isPending}
            >
              Rechazar
            </CustomButton>
            <CustomButton
              type="button"
              className="inline-flex items-center gap-2"
              onClick={handleAprobar}
              disabled={isPending}
            >
              <CircleCheckGreenIcon sx={{ fontSize: "18px" }} />
              Aprobar
            </CustomButton>
          </div>
        </div>
      </CustomModal>

      <RejectReasonModal
        open={showReject}
        count={1}
        isPending={isPending}
        onClose={() => setShowReject(false)}
        onConfirm={(motivo) => resolve({ ids: [individualId], accion: "RECHAZAR", usuario, motivo })}
      />
    </>
  );
};
