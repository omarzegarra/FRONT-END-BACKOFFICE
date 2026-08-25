import React, { useState, useMemo, useRef, useEffect } from "react";
import { usePlanContableMaestroTable } from "./usePlanContableMaestroTable";
import { useReplicacion } from "../replicacion/useReplicacion";
import { rechazarCuentaMaestra } from "../../service/plan-contable-maestro.service";
import { showCustomToast } from "modules/public-funds/modules/simulator/atoms/CustomToast";
import { TemplateReadySearch } from "modules/bookkeeping/components/TemplateReadySearch/TemplateReadySearch";
import { Box, Skeleton, TableCell, TableRow, TableSortLabel } from "@mui/material";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { CustomCheckbox } from "@ui/Atoms/CustomCheckbox/CustomCheckbox";
import { COLUMNS_PLAN_CONTABLE_MAESTRO } from "../../const/columns.const";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { formatDate } from "@fullcalendar/core";
import { RowActionMenu } from "../components/RowActionMenu";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { ModalReplicacionFiltro } from "../replicacion/ModalReplicacionFiltro";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { ModalNuevaCuenta } from "../modal-nueva-cuenta-asset/ModalNuevaCuentaAsset";
import { DetailItem } from "@ui/DetailItem/DetailItem";
import { CustomModalConfirmation } from "@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation";
import { formatFecha } from "modules/bookkeeping/modules/tesoreria-st/movimientos/utils/formatFecha";
import { EstadoBadge } from "../components/EstadoBadge";
import { toast } from "react-toastify";
import { CustomModalConfirmationRich } from "@ui/Atoms/CustomModalConfirmationRich/CustomModalConfirmationRich";
import { usePlanContableMaestroModals } from "./usePlanContableMaestroModals";
import { ModalRechazo } from "../modal-rechazo/ModalRechazo";
import { ModalDetalle } from "../modal-detalle/ModalDetalle";
import { getCorrienteLabel, getMovimientoLabel, getTipoCuentaLabel, getTipoMonedaLabel, H } from "../../utils/cuentaMaestra.utils";

export const PlanContableMaestroTable = () => {
  const {
    dataTable, isFetchingDataTable, totalElements, totalPages,
    page, size, setUrlParams, refreshTable,
    handleOpenEdit, editTarget, setEditTarget,
    handleOpenDetail, detailTarget, setDetailTarget,
    handleEnviarAprobacion, handleAprobar, handleBloquear,
    handleDesbloquear, handleMarcarObsoleto,
    selectRow, handleSelectRow, toggleSelectAllRows,
    handleEnviarAprobacionMasivo, handleAprobarMasivo, handleRechazarMasivo,
    handleEliminar, handleEliminarMasivo,
    sortKey,
    sortDir,
    handleSort,
  } = usePlanContableMaestroTable();

  const {
    rejectTarget, setRejectTarget,
    motivoRechazo, setMotivoRechazo,
    blockTarget, setBlockTarget,
    obsoleteTarget, setObsoleteTarget,
    approveTarget, setApproveTarget,
    massRejectOpen, setMassRejectOpen,
    handleConfirmReject, handleConfirmBlock,
    handleConfirmObsolete, handleConfirmApprove,
  } = usePlanContableMaestroModals(
    handleAprobar,
    handleBloquear,
    handleMarcarObsoleto,
    handleRechazarMasivo,
    refreshTable,
  );

  const [deleteTarget, setDeleteTarget] = useState<{ id: number; cuenta: string } | null>(null);
  const [massDeleteOpen, setMassDeleteOpen] = useState(false);

  const replicacion = useReplicacion(refreshTable);

  const { hasDraft, hasPending } = useMemo(() => {
    let hasDraft = false;
    let hasPending = false;
    for (const r of selectRow) {
      if (r.estado === "B") hasDraft = true;
      else if (r.estado === "P") hasPending = true;
      if (hasDraft && hasPending) break;
    }
    return { hasDraft, hasPending };
  }, [selectRow]);

  const anclaRef = useRef<HTMLDivElement>(null);
  const centinelaRef = useRef<HTMLTableRowElement>(null);
  const [limite, setLimite] = useState(50);
  const BLOQUE = 50;
  const selSet = useMemo(() => new Set(selectRow.map((r) => r.id)), [selectRow]);
  const total = dataTable.length;
  const visibles = dataTable.slice(0, limite);

  useEffect(() => {
    const cent = centinelaRef.current;
    if (!cent) return;
    const obs = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) setLimite((prev) => Math.min(total, prev + BLOQUE)); },
      { rootMargin: "300px" }
    );
    obs.observe(cent);
    return () => obs.disconnect();
  }, [total, limite]);

  return (
    <Box>
      {dataTable.length === 0 && !isFetchingDataTable ? (
        <TemplateReadySearch
          title="Empieza tu búsqueda"
          desc="Usa los filtros y presiona buscar para ver los registros contables."
        />
      ) : (
        <>
          {selectRow.length > 0 && (
            <div className="mb-4 flex flex-col gap-3 rounded-md border border-blue-100 bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-sm font-medium text-gray-700">{selectRow.length} seleccionada(s)</span>
              <div className="flex flex-wrap gap-3">
                <CustomButton sizes="sm" disabled={!hasDraft} onClick={handleEnviarAprobacionMasivo}>Enviar a aprobación</CustomButton>
                <CustomButton sizes="sm" variant="success" disabled={!hasPending} onClick={handleAprobarMasivo}>Aprobación</CustomButton>
                <CustomButton sizes="sm" variant="danger" disabled={!hasPending} onClick={() => setMassRejectOpen(true)}>Rechazar</CustomButton>
                <CustomButton sizes="sm" variant="danger" onClick={() => setMassDeleteOpen(true)}>Eliminar</CustomButton>
              </div>
            </div>
          )}

          {isFetchingDataTable ? <Skeleton variant="rectangular" height="400px" /> : (
            <div ref={anclaRef}>
              <CustomTableContainer data={dataTable}>
                <CustomTableHead className="[&_th]:sticky [&_th]:top-0 [&_th]:z-[2] [&_th]:bg-skyblue-800">
                  <TableRow>
                    <TableCell align="center" width="50px">
                      <CustomCheckbox
                        checked={dataTable.length > 0 && selectRow.length === dataTable.length}
                        indeterminate={selectRow.length > 0 && selectRow.length < dataTable.length}
                        onChange={() => toggleSelectAllRows(dataTable)}
                      />
                    </TableCell>
                    {COLUMNS_PLAN_CONTABLE_MAESTRO.map((column) => (
                      <CustomTableCell key={column.key} align="center" width="200px">
                          {column.key === 'accion' ? column.label : (
                              <TableSortLabel
                                  active={sortKey === column.key}
                                  direction={sortKey === column.key ? sortDir : 'asc'}
                                  onClick={() => handleSort(column.key)}
                              >
                                  {column.label}
                              </TableSortLabel>
                          )}
                      </CustomTableCell>
                  ))}
                  </TableRow>
                </CustomTableHead>
                <CustomTableBody>
                  {visibles.map((row) => (
                    <TableRow key={row.id} style={{ height: H }}>
                      <CustomTableCell align="center">
                        <CustomCheckbox checked={selSet.has(row.id)} onChange={() => handleSelectRow(row)} />
                      </CustomTableCell>
                      <CustomTableCell align="center">
                        <span className={String(row.tipoCuenta?? "").toUpperCase().startsWith("T")? "font-semibold text-blue-300" : "font-normal"}>
                          {row.cuenta}
                        </span>
                      </CustomTableCell>
                      <CustomTableCell align="center">
                        <span className={String(row.tipoCuenta?? "").toUpperCase().startsWith("T")? "font-semibold text-blue-300" : "font-normal"}>
                          {row.nombreCuenta}
                        </span>
                      </CustomTableCell>
                      {/* <CustomTableCell align="center">{getTipoCuentaLabel(row.tipoCuenta)}</CustomTableCell> */}
                      <CustomTableCell align="center">
                        <span className={String(row.tipoCuenta?? "").toUpperCase().startsWith("T")? "font-semibold text-blue-300" : "font-normal"}>
                          {row.tipoPcge}
                        </span>
                      </CustomTableCell>
                      <CustomTableCell align="center">
                        <span className={String(row.tipoCuenta?? "").toUpperCase().startsWith("T")? "font-semibold text-blue-300" : "font-normal"}>
                          {getTipoMonedaLabel(row.moneda)}
                        </span>
                      </CustomTableCell>
                      <CustomTableCell align="center">
                        <span className={String(row.tipoCuenta?? "").toUpperCase().startsWith("T")? "font-semibold text-blue-300" : "font-normal"}>
                          {getCorrienteLabel(row.corriente)}
                        </span>
                      </CustomTableCell>
                      <CustomTableCell align="center">
                        <span className={String(row.tipoCuenta?? "").toUpperCase().startsWith("T")? "font-semibold text-blue-300" : "font-normal"}>
                          {getMovimientoLabel(row.seUtiliza)}
                        </span>
                      </CustomTableCell>
                      <CustomTableCell align="center">
                        <span className={String(row.tipoCuenta?? "").toUpperCase().startsWith("T")? "font-semibold text-blue-300" : "font-normal"}>
                          {row.eeff}
                        </span>
                      </CustomTableCell>
                      <CustomTableCell align="center">
                        <span className={String(row.tipoCuenta?? "").toUpperCase().startsWith("T")? "font-semibold text-blue-300" : "font-normal"}>
                        {row.cod}
                        </span>
                      </CustomTableCell>
                      <CustomTableCell align="center">
                        <span className={String(row.tipoCuenta?? "").toUpperCase().startsWith("T")? "font-semibold text-blue-300" : "font-normal"}>
                          {row.signoEeff}
                        </span>
                      </CustomTableCell>
                      <CustomTableCell align="center" width="160px"><EstadoBadge estado={row.estado} /></CustomTableCell>
                      <CustomTableCell align="center">
                        <span className={String(row.tipoCuenta?? "").toUpperCase().startsWith("T")? "font-semibold text-blue-300" : "font-normal"}>
                          {formatDate(row.fechaCreacion) ?? "-"}
                        </span>
                      </CustomTableCell>
                      <CustomTableCell align="center">
                        <RowActionMenu
                          onView={() => handleOpenDetail(row.id)}
                          {...(row.estado === "B" ? { onEdit: () => handleOpenEdit(row.id), onEnviarAprobacion: () => handleEnviarAprobacion(row.id) } : {})}
                          {...(row.estado === "P" ? { onAprobar: () => setApproveTarget({ id: row.id, cuenta: row.cuenta, nomCuenta: row.nombreCuenta }), onRechazar: () => setRejectTarget({ id: row.id, cuenta: row.cuenta }) } : {})}
                          {...(row.estado === "A" ? { onReplicar: () => replicacion.openReplicacion({ id: row.id, cuenta: row.cuenta, nombreCuenta: row.nombreCuenta }), onBloquear: () => setBlockTarget({ id: row.id, cuenta: row.cuenta }), onEliminar: () => setDeleteTarget({ id: row.id, cuenta: row.cuenta }) } : {})}
                          {...(row.estado === "X" ? { onDesbloquear: () => handleDesbloquear(row.id), onMarcarObsoleta: () => setObsoleteTarget({ id: row.id, cuenta: row.cuenta }) } : {})}
                          {...(row.estado === "B" ? { onEdit: () => handleOpenEdit(row.id), onEnviarAprobacion: () => handleEnviarAprobacion(row.id), onEliminar: () => setDeleteTarget({ id: row.id, cuenta: row.cuenta }), } : {})}
                        />
                      </CustomTableCell>
                    </TableRow>
                  ))}
                  {limite < total && (
                    <tr ref={centinelaRef} style={{ height: 1 }} aria-hidden>
                      <td colSpan={COLUMNS_PLAN_CONTABLE_MAESTRO.length + 1} style={{ padding: 0, border: 0 }} />
                    </tr>
                  )}
                </CustomTableBody>
              </CustomTableContainer>
            </div>
          )}

          <div className="mt-[25px] mb-3 flex justify-between">
            {isFetchingDataTable ? <Skeleton variant="rectangular" width="400px" height={48} /> : (
              <TotalElementSelect totalElement={totalElements} setUrlParams={setUrlParams} lastOpntion={totalElements} size={size} />
            )}
            {isFetchingDataTable ? <Skeleton variant="rectangular" width="400px" height={48} /> : (
              <PaginationTable totalPages={totalPages} setUrlParams={setUrlParams} pageParams={page} />
            )}
          </div>
        </>
      )}

      <ModalReplicacionFiltro open={replicacion.isOpen} onClose={replicacion.closeModal} cuentaInicial={replicacion.cuentaActual} />

      <ModalRechazo
        open={!!rejectTarget || massRejectOpen}
        massRejectOpen={massRejectOpen}
        motivoRechazo={motivoRechazo}
        setMotivoRechazo={setMotivoRechazo}
        onClose={() => { setRejectTarget(null); setMassRejectOpen(false); setMotivoRechazo(""); }}
        onConfirm={handleConfirmReject}
      />

      {editTarget && <ModalNuevaCuenta open={!!editTarget} assetToEdit={editTarget} onClose={() => setEditTarget(null)} />}

      <ModalDetalle detailTarget={detailTarget} onClose={() => setDetailTarget(null)} />

      <CustomModalConfirmationRich
        open={!!blockTarget}
        onClose={() => setBlockTarget(null)}
        onConfirm={handleConfirmBlock}
        title="Bloquear cuenta"
        content={<>La cuenta {blockTarget?.cuenta ?? ""} cambiará de APROBADA a <span style={{ color: "#EC0000", fontWeight: 600 }}>BLOQUEADA</span>.</>}
        question="¿Desea continuar?"
        labelPrimary="Bloquear"
        labelSecundary="Cancelar"
      />

      <CustomModalConfirmation
        open={!!obsoleteTarget}
        onClose={() => setObsoleteTarget(null)}
        onConfirm={handleConfirmObsolete}
        title="Marcar cuenta obsoleta"
        content={`La cuenta ${obsoleteTarget?.cuenta ?? ""} quedará como OBSOLETA y solo lectura.`}
        question="¿Está seguro? Esta acción no se puede deshacer"
        labelPrimary="Marcar obsoleta"
        labelSecundary="Cancelar"
      />

      <CustomModalConfirmation
        open={!!approveTarget}
        onClose={() => setApproveTarget(null)}
        onConfirm={handleConfirmApprove}
        title="Aprobar cuenta"
        content={`¿Está seguro de aprobar la cuenta ${approveTarget?.cuenta ?? ""} ${approveTarget?.nomCuenta ?? ""}?`}
        question=""
        labelPrimary="Confirmar"
        labelSecundary="Cancelar"
      />

      <CustomModalConfirmation
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={async () => {
          if (!deleteTarget) return;
          await handleEliminar(deleteTarget.id);
          setDeleteTarget(null);
        }}
        title="Eliminar cuenta"
        content={`¿Está seguro de eliminar la cuenta ${deleteTarget?.cuenta ?? ""}?`}
        question="Esta acción no se puede deshacer."
        labelPrimary="Eliminar"
        labelSecundary="Cancelar"
      />

      <CustomModalConfirmation
        open={massDeleteOpen}
        onClose={() => setMassDeleteOpen(false)}
        onConfirm={async () => {
          await handleEliminarMasivo();
          setMassDeleteOpen(false);
        }}
        title="Eliminar cuentas"
        content={`Se eliminarán las ${selectRow.length} cuenta(s) seleccionadas.`}
        question="Esta acción no se puede deshacer."
        labelPrimary="Eliminar"
        labelSecundary="Cancelar"
      />
    </Box>
  );
};