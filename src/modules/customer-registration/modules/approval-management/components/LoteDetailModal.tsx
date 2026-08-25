import { useEffect, useState } from "react";
import { Checkbox, Skeleton } from "@mui/material";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { CircleCheckGreenIcon, DocumentTextIcon, ArrowSelectIcon } from "@global/icons";
import { toast } from "react-toastify";
import { useApprovalModalState } from "../store/useApprovalModalState";
import { useGetLoteDetail } from "../hooks/useGetLoteDetail";
import { useResolveApproval } from "../hooks/useResolveApproval";
import { useApprovalPermissions } from "../hooks/useApprovalPermissions";
import { RejectReasonModal } from "./RejectReasonModal";
import { IParentescoRefDisplay } from "../interfaces/approval-management.interface";

const dash = (value: string | null | undefined) => value?.trim() || "-";

const dashNum = (value: number | null | undefined, suffix = "") =>
  value === null || value === undefined ? "-" : `${value}${suffix}`;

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

export const LoteDetailModal = () => {
  const loteId = useApprovalModalState((state) => state.loteId);
  const closeLote = useApprovalModalState((state) => state.closeLote);

  const [selected, setSelected] = useState<number[]>([]);
  const [showReject, setShowReject] = useState(false);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const { rows, isFetching, isLoading, totalPages, page, setPage, refetchDetail } = useGetLoteDetail(loteId);
  const { usuario } = useApprovalPermissions();

  // La selección debe acumularse entre páginas del mismo lote (elegir 5 en
  // la página 1 y 5 más en la página 2 debe dejar 10 seleccionados) -- solo
  // se limpia cuando se abre un lote distinto (o se cierra el modal), nunca
  // por el simple hecho de cambiar de página.
  useEffect(() => {
    setSelected([]);
    setShowReject(false);
    setExpandedId(null);
  }, [loteId]);

  // Al cambiar de página sí se colapsa cualquier fila expandida (esos datos
  // ya no están a la vista), pero la selección se mantiene intacta.
  useEffect(() => {
    setExpandedId(null);
  }, [rows]);

  // Igual que en las tablas de fuera: si se resuelve la última fila de la
  // página del detalle, el SP devuelve 0 filas y con ellas se pierde el
  // total real (viaja embebido en cada fila). No se puede confiar en
  // totalPages cuando la lista viene vacía -- se retrocede una página.
  useEffect(() => {
    if (isFetching || page <= 1) return;
    if (rows.length === 0) {
      setPage(page - 1);
    }
  }, [isFetching, rows.length, page, setPage]);

  const handleClose = () => {
    setSelected([]);
    setShowReject(false);
    closeLote();
  };

  const { resolve, isPending } = useResolveApproval(() => {
    setSelected([]);
    setShowReject(false);
    refetchDetail();
  });

  if (!loteId) return null;

  // "Seleccionar todo" solo debe mirar la página actual -- con selección
  // acumulada entre páginas, comparar selected.length contra rows.length
  // (de la página 1) quedaría marcado como "todo seleccionado" en la
  // página 2 aunque ninguna de sus filas lo esté.
  const currentPageIds = rows.map((r) => r.id);
  const allSelected = currentPageIds.length > 0 && currentPageIds.every((id) => selected.includes(id));
  const selectedInPage = currentPageIds.filter((id) => selected.includes(id)).length;

  const toggleAll = () => {
    setSelected((prev) =>
      allSelected
        ? prev.filter((id) => !currentPageIds.includes(id))
        : Array.from(new Set([...prev, ...currentPageIds]))
    );
  };

  const toggleOne = (id: number) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  // Acordeón: solo una fila expandida a la vez -- abrir otra cierra la anterior.
  const toggleExpand = (id: number) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const handleAprobarSeleccionados = () => {
    if (selected.length === 0) {
      toast.error("Selecciona al menos un registro.");
      return;
    }
    resolve({ ids: selected, accion: "APROBAR", usuario });
  };

  const handleRechazarSeleccionados = () => {
    if (selected.length === 0) {
      toast.error("Selecciona al menos un registro.");
      return;
    }
    setShowReject(true);
  };

  return (
    <>
      <CustomModal open={!!loteId} onClose={handleClose} width="900px">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <DocumentTextIcon sx={{ fontSize: "26px", color: "#1164E7" }} />
            <h3 className="text-xl font-semibold text-blue-400">Solicitud de Carga Masiva</h3>
          </div>

          {isLoading ? (
            <Skeleton variant="rectangular" height="300px" />
          ) : rows.length === 0 ? (
            <div className="text-center py-10 text-gray-400">
              No quedan registros pendientes en este lote.
            </div>
          ) : (
            <>
              <div className="text-sm text-black bg-blue-50 rounded-md px-3 py-2 inline-block">
                <span className="font-semibold">{selectedInPage}</span> de{" "}
                <span className="font-semibold">{rows.length}</span> seleccionados en esta página
                {selected.length !== selectedInPage && (
                  <>
                    {" "}· <span className="font-semibold">{selected.length}</span> en total
                  </>
                )}
              </div>

              <div className="border border-gray-200 rounded-lg max-h-[400px] overflow-y-auto">
                <div className="flex items-center gap-3 px-3 py-2 bg-[#EBF7FF] sticky top-0 z-10">
                  <Checkbox checked={allSelected} onChange={toggleAll} size="small" />
                  <div className="flex-1 grid grid-cols-4 gap-2 text-xs font-semibold text-black">
                    <span>Empresa</span>
                    <span>N° Documento</span>
                    <span>Nombre / Razón social</span>
                    <span>Tipo de vinculación</span>
                  </div>
                  <div className="w-6" />
                </div>

                <div className="divide-y divide-gray-200">
                  {rows.map((row) => {
                    const isExpanded = expandedId === row.id;
                    const isSelected = selected.includes(row.id);
                    return (
                      <div key={row.id}>
                        <div
                          className={`flex items-center gap-3 px-3 py-2 cursor-pointer hover:bg-blue-50 transition-colors duration-200 ${isSelected ? "bg-blue-50" : ""}`}
                          onClick={() => toggleExpand(row.id)}
                        >
                          <Checkbox
                            checked={isSelected}
                            onClick={(e) => e.stopPropagation()}
                            onChange={() => toggleOne(row.id)}
                            size="small"
                          />
                          <div className="flex-1 grid grid-cols-4 gap-2 text-sm text-black">
                            <span className="truncate" title={row.company}>{dash(row.company)}</span>
                            <span className="truncate" title={row.documentNumber}>{dash(row.documentNumber)}</span>
                            <span className="truncate" title={row.name}>{dash(row.name)}</span>
                            <span className="truncate" title={row.linkageType}>{dash(row.linkageType)}</span>
                          </div>
                          <span className={`block w-5 h-5 shrink-0 transition-transform ${isExpanded ? "rotate-180" : ""}`}>
                            <ArrowSelectIcon className="fill-[#00000089]" />
                          </span>
                        </div>

                        {isExpanded && (
                          <div className="bg-blue-50 border-t border-gray-200 px-4 py-3">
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
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end items-center gap-3">
                {totalPages > 0 && (
                  <span className="text-sm text-gray-500 whitespace-nowrap">
                    Página {page} de {totalPages}
                  </span>
                )}
                <PaginationTable
                  totalPages={totalPages}
                  setUrlParams={({ page: newPage }) => setPage(newPage)}
                  pageParams={page}
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <CustomButton
                  type="button"
                  variant="none"
                  className={`rounded-[10px] border-2 px-4 py-2 flex items-center justify-center font-medium text-sm transition-colors ease-in-out duration-200 ${
                    selected.length === 0
                      ? "border-[#EBF7FF] text-blue-200 bg-[#EBF7FF] cursor-not-allowed"
                      : "border-red-400 text-red-400 bg-white"
                  }`}
                  onClick={handleRechazarSeleccionados}
                  disabled={isPending || selected.length === 0}
                >
                  Rechazar ({selected.length})
                </CustomButton>
                <CustomButton
                  type="button"
                  variant="none"
                  className={`rounded-[10px] border-2 px-4 py-2 flex items-center justify-center gap-2 font-medium text-sm transition-colors ease-in-out duration-200 ${
                    selected.length === 0
                      ? "border-[#EBF7FF] text-blue-200 bg-[#EBF7FF] cursor-not-allowed"
                      : "border-blue-400 text-white bg-blue-400"
                  }`}
                  onClick={handleAprobarSeleccionados}
                  disabled={isPending || selected.length === 0}
                >
                  <span
                    className={`inline-flex transition-opacity ease-in-out duration-200 ${
                      selected.length === 0 ? "opacity-40" : "opacity-100"
                    }`}
                  >
                    <CircleCheckGreenIcon sx={{ fontSize: "18px" }} />
                  </span>
                  Aprobar ({selected.length})
                </CustomButton>
              </div>
            </>
          )}
        </div>
      </CustomModal>

      <RejectReasonModal
        open={showReject}
        count={selected.length}
        isPending={isPending}
        onClose={() => setShowReject(false)}
        onConfirm={(motivo) => resolve({ ids: selected, accion: "RECHAZAR", usuario, motivo })}
      />
    </>
  );
};
